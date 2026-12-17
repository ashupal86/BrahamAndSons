import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";

export type NewsletterPayload = { email: string; exp: number };
export function signNewsletterToken(payload: NewsletterPayload, secret = process.env.NEWSLETTER_TOKEN_SECRET) {
  if (!secret) throw new Error("Newsletter confirmation is not configured");
  const data = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const signature = createHmac("sha256", secret).update(data).digest("base64url");
  return `${data}.${signature}`;
}
export function verifyNewsletterToken(token: string, now = Date.now(), secret = process.env.NEWSLETTER_TOKEN_SECRET): NewsletterPayload | null {
  if (!secret || token.length > 2048) return null;
  const [data, signature, extra] = token.split(".");
  if (!data || !signature || extra) return null;
  const expected = createHmac("sha256", secret).update(data).digest();
  let supplied: Buffer;
  try { supplied = Buffer.from(signature, "base64url"); } catch { return null; }
  if (expected.length !== supplied.length || !timingSafeEqual(expected, supplied)) return null;
  try {
    const payload: unknown = JSON.parse(Buffer.from(data, "base64url").toString("utf8"));
    const parsed = z.object({ email: z.email(), exp: z.number().int() }).safeParse(payload);
    return parsed.success && parsed.data.exp > now ? parsed.data : null;
  } catch { return null; }
}
