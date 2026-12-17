"use server";
import { headers } from "next/headers";
import { Resend } from "resend";
import { verifyStartedAt } from "@/lib/security/signed-time";
import { startNewsletter } from "@/lib/newsletter/send-confirmation";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { enquirySchema } from "@/lib/enquiry/schema";
import { fallbackContact } from "@/lib/fallback-contact";
export type EnquiryState = { ok: boolean; message?: string; errors?: Record<string, string>; startedAt?: string };
const attempts = new Map<string, number[]>();
async function failureMessage() {
  const settings = await getSiteSettings();
  return `We couldn't send your enquiry. Call or WhatsApp us on ${settings?.phone || fallbackContact.phone}.`;
}
export async function submitEnquiry(_previous: EnquiryState, formData: FormData): Promise<EnquiryState> {
  const startedAt = String(formData.get("startedAt") ?? "");
  if (formData.get("website")) return { ok: true };
  if (!verifyStartedAt(startedAt) || Date.now() - Number(startedAt.split(".")[0]) < 3000) return { ok: false, message: "Please wait a moment, then try again." };
  const requestHeaders = await headers();
  const ip = requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter(time => now - time < 600_000);
  if (recent.length >= 5) return { ok: false, message: await failureMessage() };
  recent.push(now); attempts.set(ip, recent);
  const parsed = enquirySchema.safeParse({
    name: formData.get("name"), phone: formData.get("phone"), email: formData.get("email") || "",
    projectType: formData.get("projectType"), city: formData.get("city"), budget: formData.get("budget"),
    message: formData.get("message") || "", newsletterOptIn: formData.get("newsletterOptIn") === "on",
  });
  if (!parsed.success) {
    return { ok: false, errors: Object.fromEntries(parsed.error.issues.map(issue => [String(issue.path[0]), issue.message])) };
  }
  if (!process.env.RESEND_API_KEY || !process.env.LEADS_TO_EMAIL || !process.env.EMAIL_FROM) return { ok: false, message: await failureMessage() };
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const { name, phone, email, ...details } = parsed.data;
    const result = await resend.emails.send({ from: process.env.EMAIL_FROM, to: process.env.LEADS_TO_EMAIL, ...(email ? { replyTo: email } : {}), subject: `Website enquiry from ${name}`, text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email || "Not provided"}`, ...Object.entries(details).map(([key, value]) => `${key}: ${value}`)].join("\n") });
    if (result.error) return { ok: false, message: await failureMessage() };
    if (parsed.data.newsletterOptIn && email) {
      try { await startNewsletter(email); } catch { /* The enquiry is delivered independently of newsletter confirmation. */ }
    }
    return { ok: true };
  } catch {
    return { ok: false, message: await failureMessage() };
  }
}
