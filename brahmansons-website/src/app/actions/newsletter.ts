"use server";
import { Resend } from "resend";
import { z } from "zod";
import { verifyNewsletterToken } from "@/lib/newsletter/token";
import { startNewsletter } from "@/lib/newsletter/send-confirmation";

const newsletterSchema = z.object({ email: z.email().max(254), consent: z.literal("on") });
export type NewsletterState = { ok: boolean; message?: string };
export async function subscribe(_previous: NewsletterState, formData: FormData): Promise<NewsletterState> {
  const parsed = newsletterSchema.safeParse({ email: formData.get("email"), consent: formData.get("consent") });
  if (!parsed.success) return { ok: false, message: "Enter a valid email and confirm your consent." };
  try { await startNewsletter(parsed.data.email); return { ok: true }; }
  catch { return { ok: false, message: "We couldn't send a confirmation email. Please try again later." }; }
}
export async function confirmNewsletter(token: string) {
  const payload = verifyNewsletterToken(token);
  if (!payload || !process.env.RESEND_API_KEY || !process.env.RESEND_AUDIENCE_ID) return false;
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.contacts.create({ email: payload.email, unsubscribed: false, audienceId: process.env.RESEND_AUDIENCE_ID });
    return !result.error;
  } catch { return false; }
}
