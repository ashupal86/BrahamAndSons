import { Resend } from "resend";
import { signNewsletterToken } from "./token";
import { getSiteSettings } from "@/lib/sanity/fetch";

export async function startNewsletter(email: string) {
  if (!process.env.RESEND_API_KEY || !process.env.EMAIL_FROM || !process.env.NEWSLETTER_TOKEN_SECRET) throw new Error("Newsletter is not configured");
  const token = signNewsletterToken({ email, exp: Date.now() + 48 * 60 * 60 * 1000 });
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";
  const settings = await getSiteSettings();
  const resend = new Resend(process.env.RESEND_API_KEY);
  const result = await resend.emails.send({ from: process.env.EMAIL_FROM, to: email, subject: `Confirm your ${settings?.name ? `${settings.name} ` : ""}newsletter subscription`, text: `Please confirm your subscription: ${base}/newsletter/confirm?token=${encodeURIComponent(token)}${settings ? `\n\n${settings.name}` : ""}` });
  if (result.error) throw new Error("Newsletter confirmation could not be sent");
}
