import { z } from "zod";
import { normalisePhone } from "./phone";
import type { ClosedReason } from "./registration-status";

/** Bump this whenever the consent wording on the form changes. */
export const CONSENT_VERSION = "2026-12-v1";

const utmField = z.string().trim().max(100).optional();

export const registrationSchema = z.object({
  firstName: z
    .string()
    .trim()
    .min(2, "Please enter your first name")
    .max(40, "That name is a bit long")
    .regex(/^[\p{L}][\p{L}\s'’-]*$/u, "Please use letters only"),

  phone: z
    .string()
    .trim()
    .min(1, "Please enter your WhatsApp number")
    .refine(
      (v) => normalisePhone(v) !== null,
      "Enter a valid number, e.g. 0803 123 4567 or +44 7700 900123"
    )
    .transform((v) => normalisePhone(v) as string),

  consent: z
    .boolean()
    .refine((v) => v === true, "Please tick this box so we can send your class details"),

  marketingConsent: z.boolean(),

  utm: z
    .object({
      source: utmField,
      medium: utmField,
      campaign: utmField,
      content: utmField,
      term: utmField,
    })
    .optional(),
});

export type RegistrationInput = z.input<typeof registrationSchema>;
export type RegistrationData = z.output<typeof registrationSchema>;

export type RegisterResponse =
  | { status: "ok" }
  | { status: "already_registered" }
  | {
      status: "error";
      code:
        | "VALIDATION"
        | "REGISTRATION_CLOSED"
        | "BACKEND_NOT_CONFIGURED"
        | "RATE_LIMITED"
        | "RETRY"
        | "SERVER";
      message: string;
      fieldErrors?: Record<string, string>;
      reason?: ClosedReason;
    };