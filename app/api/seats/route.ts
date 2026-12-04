import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";
import { dbConfigured, prisma } from "@/lib/db";
import { getRegistrationState } from "@/lib/registration-status";

export async function GET(request: Request) {
  // Reading request data keeps this handler dynamic (never prerendered at build time).
  void request.headers.get("accept");

  const { capacity } = siteConfig.registration;
  let count: number | null = null;

  if (capacity.enforce && dbConfigured) {
    try {
      count = await prisma.registration.count();
    } catch {
      console.error("seats: could not read registration count");
    }
  }

  const state = getRegistrationState(count);

  return NextResponse.json(
    {
      ...state,
      configured: dbConfigured,
      capacityEnforced: capacity.enforce,
      capacityMax: capacity.max,
    },
    { headers: { "Cache-Control": "public, s-maxage=10, stale-while-revalidate=30" } }
  );
}