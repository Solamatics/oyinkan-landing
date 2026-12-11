"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Loader2, Lock } from "lucide-react";
import { useRegistration } from "@/components/registration-provider";
import { siteConfig } from "@/config/site";
import { registrationSchema, type RegisterResponse } from "@/lib/schemas";
import { cn } from "@/lib/utils";
import { getUtm } from "@/lib/utm";

type FieldKey = "firstName" | "phone" | "consent";
type Errors = Partial<Record<FieldKey, string>>;

interface Values {
  firstName: string;
  phone: string;
  consent: boolean;
  marketingConsent: boolean;
  website: string; // honeypot, must stay empty
}

const FIELD_ORDER: FieldKey[] = ["firstName", "phone", "consent"];

function validate(v: Values): Errors {
  const result = registrationSchema.safeParse({
    firstName: v.firstName,
    phone: v.phone,
    consent: v.consent,
    marketingConsent: v.marketingConsent,
  });
  if (result.success) return {};
  const errors: Errors = {};
  for (const issue of result.error.issues) {
    const key = String(issue.path[0]) as FieldKey;
    if (FIELD_ORDER.includes(key) && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}

const inputClass = (hasError: boolean) =>
  cn(
    "h-14 w-full rounded-xl border bg-white px-4 text-base text-forest placeholder:text-forest/40 transition-colors",
    "focus:border-leaf focus:outline-none focus:ring-4 focus:ring-leaf/15",
    hasError ? "border-red-600" : "border-forest/20"
  );

export function RegistrationForm() {
  const router = useRouter();
  const { open, closedReason, configured, markClosed } = useRegistration();

  const [values, setValues] = useState<Values>({
    firstName: "",
    phone: "",
    consent: false,
    marketingConsent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Errors>({});
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  function update<K extends keyof Values>(key: K, value: Values[K]) {
    setValues((v) => ({ ...v, [key]: value }));
    if (key in errors) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  function blur(key: "firstName" | "phone") {
    const message = validate(values)[key];
    setErrors((e) => ({ ...e, [key]: message }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submitting) return;
    setFormError(null);

    const found = validate(values);
    setErrors(found);
    const firstInvalid = FIELD_ORDER.find((k) => found[k]);
    if (firstInvalid) {
      document.getElementById(firstInvalid)?.focus();
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: values.firstName,
          phone: values.phone,
          consent: values.consent,
          marketingConsent: values.marketingConsent,
          utm: getUtm(),
          website: values.website,
        }),
      });
      const data = (await res.json()) as RegisterResponse;

            if (data.status !== "error") {
        // "ok" or "already_registered": both go to the thank-you page
        try {
          sessionStorage.setItem("oyinkan_first_name", values.firstName.trim());
        } catch {
          /* optional personalisation only */
        }
        router.push("/thank-you");
        return; // keep the button disabled while navigating
      }

      if (data.code === "VALIDATION" && data.fieldErrors) {
        setErrors(data.fieldErrors as Errors);
      }
      if (data.code === "REGISTRATION_CLOSED" && data.reason) {
        markClosed(data.reason);
      }
      setFormError(data.message);
    } catch {
      setFormError(
        "We could not reach the server. Please check your connection and try again."
      );
    } finally {
    setSubmitting(false);
    }
  }

  if (!open) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-[0_30px_70px_-35px_rgba(23,61,43,0.45)] ring-1 ring-forest/10">
        <h3 className="font-serif text-2xl font-semibold text-forest">
          {closedReason === "capacity"
            ? "All seats have been taken."
            : "Registration has closed."}
        </h3>
        <p className="mt-3 leading-relaxed text-forest/75">
          Thank you for your interest in this masterclass. To hear about the next
          one, follow {siteConfig.brand.name} on social media or message us at{" "}
          <a className="font-semibold text-leaf underline" href={`mailto:${siteConfig.contact.email}`}>
            {siteConfig.contact.email}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-3xl bg-white p-6 shadow-[0_30px_70px_-35px_rgba(23,61,43,0.45)] ring-1 ring-forest/10 sm:p-8"
    >
      <h3 className="font-serif text-2xl font-semibold text-forest">
        Reserve your free seat
      </h3>
      <p className="mt-1 text-sm text-forest/70">It takes less than a minute.</p>

      {process.env.NODE_ENV === "development" && !configured && (
        <p className="mt-4 rounded-lg bg-gold/30 p-3 text-xs text-forest">
          Dev notice: the registration backend is not connected (DATABASE_URL is
          missing). Submissions will be refused until it is.
        </p>
      )}

      <div className="mt-6 space-y-5">
        <div>
          <label htmlFor="firstName" className="mb-1.5 block text-sm font-semibold text-forest">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            autoComplete="given-name"
            placeholder="e.g. Ada"
            value={values.firstName}
            onChange={(e) => update("firstName", e.target.value)}
            onBlur={() => blur("firstName")}
            aria-invalid={Boolean(errors.firstName)}
            aria-describedby={errors.firstName ? "firstName-error" : undefined}
            className={inputClass(Boolean(errors.firstName))}
          />
          {errors.firstName && (
            <p id="firstName-error" role="alert" className="mt-1.5 text-sm text-red-700">
              {errors.firstName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-sm font-semibold text-forest">
            WhatsApp number
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="0803 123 4567 or +44 7700 900123"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            onBlur={() => blur("phone")}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : "phone-help"}
            className={inputClass(Boolean(errors.phone))}
          />
          {errors.phone ? (
            <p id="phone-error" role="alert" className="mt-1.5 text-sm text-red-700">
              {errors.phone}
            </p>
          ) : (
            <p id="phone-help" className="mt-1.5 text-xs text-forest/65">
              Use the number you use on WhatsApp. Nigerian and international
              numbers work.
            </p>
          )}
        </div>

        {/* Honeypot: hidden from people, bots fill it in */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="website">Website</label>
          <input
            id="website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => update("website", e.target.value)}
          />
        </div>

        <div className="space-y-3 pt-1">
          <div>
            <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-forest/90">
              <input
                id="consent"
                type="checkbox"
                checked={values.consent}
                onChange={(e) => update("consent", e.target.checked)}
                aria-invalid={Boolean(errors.consent)}
                aria-describedby={errors.consent ? "consent-error" : undefined}
                className="mt-0.5 h-5 w-5 shrink-0 accent-leaf"
              />
              <span>
                I agree to receive reminders and updates about this masterclass on
                WhatsApp. <span className="text-forest/60">(Required)</span>
              </span>
            </label>
            {errors.consent && (
              <p id="consent-error" role="alert" className="mt-1.5 text-sm text-red-700">
                {errors.consent}
              </p>
            )}
          </div>

          <label className="flex cursor-pointer items-start gap-3 text-sm leading-snug text-forest/90">
            <input
              id="marketingConsent"
              type="checkbox"
              checked={values.marketingConsent}
              onChange={(e) => update("marketingConsent", e.target.checked)}
              className="mt-0.5 h-5 w-5 shrink-0 accent-leaf"
            />
            <span>
              Also send me OYINKAN wellness tips, product updates and offers.{" "}
              <span className="text-forest/60">(Optional)</span>
            </span>
          </label>
        </div>
      </div>

      <AnimatePresence>
        {formError && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            role="alert"
            className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
            <span>{formError}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-forest px-6 py-4 text-sm font-semibold uppercase tracking-[0.08em] text-ivory shadow-[0_12px_30px_-14px_rgba(23,61,43,0.7)] transition-all hover:bg-leaf disabled:cursor-not-allowed disabled:opacity-70 sm:text-[15px]"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
            Reserving your seat...
          </>
        ) : (
          "Reserve my free seat now"
        )}
      </button>

      <div className="mt-5 space-y-2 text-xs leading-relaxed text-forest/65">
        <p className="flex items-start gap-2">
          <Lock className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden />
          We will never ask for medical information or blood sugar readings.
        </p>
        <p>
          When you join the class WhatsApp group, your phone number may be
          visible to other members. See our{" "}
          <a href={siteConfig.legal.privacyUrl} className="font-semibold text-leaf underline">
            privacy policy
          </a>
          .
        </p>
      </div>
    </form>
  );
}