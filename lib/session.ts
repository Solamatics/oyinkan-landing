import { createHmac, timingSafeEqual } from "node:crypto";

export const SESSION_COOKIE = "oyinkan_registered";
export const SESSION_MAX_AGE_SECONDS = 60 * 60 * 24 * 7; // 7 days

const secret = () => process.env.REGISTRATION_COOKIE_SECRET ?? "";

export const sessionConfigured = () => secret().length >= 16;

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

export function createSessionToken(registrationId: string): string {
  const expires = Date.now() + SESSION_MAX_AGE_SECONDS * 1000;
  const payload = `${registrationId}.${expires}`;
  return `${payload}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): boolean {
  if (!token || !sessionConfigured()) return false;

  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [id, expires, signature] = parts;

  const given = Buffer.from(signature);
  const expected = Buffer.from(sign(`${id}.${expires}`));
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    return false;
  }
  return Number(expires) > Date.now();
}