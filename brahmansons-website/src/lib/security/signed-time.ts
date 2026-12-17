import { createHmac, timingSafeEqual } from "node:crypto";

export function signStartedAt(timestamp: number, secret = process.env.NEWSLETTER_TOKEN_SECRET) {
  if (!secret) return "";
  const value = String(timestamp);
  return `${value}.${createHmac("sha256", secret).update(value).digest("base64url")}`;
}
export function verifyStartedAt(token: string, secret = process.env.NEWSLETTER_TOKEN_SECRET) {
  if (!secret) return false;
  const [value, signature, extra] = token.split(".");
  if (!value || !signature || extra || !/^\d+$/.test(value)) return false;
  const expected = createHmac("sha256", secret).update(value).digest();
  let actual: Buffer;
  try { actual = Buffer.from(signature, "base64url"); } catch { return false; }
  if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) return false;
  const elapsed = Date.now() - Number(value);
  // Generous window: a real visitor may take a long time writing a project brief.
  return elapsed >= 0 && elapsed <= 2 * 60 * 60 * 1000;
}
