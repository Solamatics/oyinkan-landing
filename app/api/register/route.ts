import { NextResponse } from "next/server";
import { Prisma } from "@/lib/generated/prisma/client";
import { siteConfig } from "@/config/site";
import { dbConfigured, prisma } from "@/lib/db";
import { rateLimit } from "@/lib/rate-limit";
import { getRegistrationState } from "@/lib/registration-status";
import {
  CONSENT_VERSION,
  registrationSchema,
  type RegisterResponse,
} from "@/lib/schemas";
import {
  SESSION_COOKIE,
  SESSION_MAX_AGE_SECONDS,
  createSessionToken,
  sessionConfigured,
} from "@/lib/session";

class CapacityError extends Error {}

const json = (body: RegisterResponse, status = 200) =>
  NextResponse.json(body, { status });

/** Success response that also hands the visitor their access cookie. */
function withSession(body: RegisterResponse, status: number, registrationId: string) {
  const res = NextResponse.json(body, { status });
  res.cookies.set(SESSION_COOKIE, createSessionToken(registrationId), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_MAX_AGE_SECONDS,
  });
  return res;
}

export async function POST(req: Request) {
  // 1. Basic abuse protection
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (!rateLimit(`register:${ip}`, 6, 10 * 60 * 1000)) {
    return json(
      {
        status: "error",
        code: "RATE_LIMITED",
        message: "Too many attempts. Please wait a few minutes and try again.",
      },
      429
    );
  }

  // 2. Parse body
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ status: "error", code: "VALIDATION", message: "Invalid request." }, 400);
  }

  // 3. Honeypot: bots fill the hidden "website" field. Pretend success, store nothing.
  if (
    typeof body === "object" &&
    body !== null &&
    typeof (body as Record<string, unknown>).website === "string" &&
    ((body as Record<string, unknown>).website as string).length > 0
  ) {
    return json({ status: "ok" });
  }

  // 4. Validate
  const parsed = registrationSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json(
      {
        status: "error",
        code: "VALIDATION",
        message: "Please check the highlighted fields.",
        fieldErrors,
      },
      400
    );
  }
  const data = parsed.data;

  // 5. Be honest when the backend is not fully connected
  if (!dbConfigured || !sessionConfigured()) {
    return json(
      {
        status: "error",
        code: "BACKEND_NOT_CONFIGURED",
        message:
          "Registration is not connected yet. Please try again shortly or contact us on WhatsApp.",
      },
      503
    );
  }

  // 6. Deadline
  const timeState = getRegistrationState(null);
  if (!timeState.open) {
    return json(
      {
        status: "error",
        code: "REGISTRATION_CLOSED",
        reason: "deadline",
        message: "Registration for this masterclass has closed.",
      },
      403
    );
  }

  const { capacity } = siteConfig.registration;

  try {
    // 7. Already registered? Treat as success so they can still reach the WhatsApp group.
    const existing = await prisma.registration.findUnique({
      where: { phone: data.phone },
      select: { id: true },
    });
    if (existing) return withSession({ status: "already_registered" }, 200, existing.id);

    // 8. Capacity check and insert in one serializable transaction (no overselling)
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        let registrationId = "";
        await prisma.$transaction(
          async (tx) => {
            if (capacity.enforce) {
              const count = await tx.registration.count();
              if (count >= capacity.max) throw new CapacityError();
            }
            const row = await tx.registration.create({
              data: {
                firstName: data.firstName,
                phone: data.phone,
                marketingConsent: data.marketingConsent,
                consentVersion: CONSENT_VERSION,
                utmSource: data.utm?.source,
                utmMedium: data.utm?.medium,
                utmCampaign: data.utm?.campaign,
                utmContent: data.utm?.content,
                utmTerm: data.utm?.term,
              },
              select: { id: true },
            });
            registrationId = row.id;
          },
          { isolationLevel: Prisma.TransactionIsolationLevel.Serializable }
        );
        return withSession({ status: "ok" }, 201, registrationId);
      } catch (e) {
        const isConflict =
          e instanceof Prisma.PrismaClientKnownRequestError && e.code === "P2034";
        if (isConflict && attempt < 2) continue; // simultaneous sign-ups, retry
        throw e;
      }
    }
    return json(
      { status: "error", code: "RETRY", message: "That was busy. Please tap the button again." },
      409
    );
  } catch (e) {
    if (e instanceof CapacityError) {
      return json(
        {
          status: "error",
          code: "REGISTRATION_CLOSED",
          reason: "capacity",
          message: "All seats have been taken. Registration is now closed.",
        },
        403
      );
    }
    if (e instanceof Prisma.PrismaClientKnownRequestError) {
      if (e.code === "P2002") {
        // Two simultaneous submissions of the same number: find the existing row
        const dup = await prisma.registration.findUnique({
          where: { phone: data.phone },
          select: { id: true },
        });
        if (dup) return withSession({ status: "already_registered" }, 200, dup.id);
      }
      if (e.code === "P2034") {
        return json(
          { status: "error", code: "RETRY", message: "That was busy. Please tap the button again." },
          409
        );
      }
      console.error("register failed, prisma code:", e.code);
    } else {
      console.error("register failed:", e instanceof Error ? e.name : "unknown");
    }
    return json(
      { status: "error", code: "SERVER", message: "Something went wrong. Please try again." },
      500
    );
  }
}