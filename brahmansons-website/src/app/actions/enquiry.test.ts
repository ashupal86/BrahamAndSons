const mockSend = jest.fn();
let mockIp = 0;
jest.mock("resend", () => ({ Resend: jest.fn().mockImplementation(() => ({ emails: { send: mockSend } })) }));
jest.mock("next/headers", () => ({ headers: jest.fn(async () => new Headers({ "x-forwarded-for": `192.0.2.${++mockIp}` })) }));
jest.mock("@/lib/sanity/fetch", () => ({ getSiteSettings: jest.fn(async () => jest.requireActual("@/content/seed.json").siteSettings) }));
jest.mock("@/lib/newsletter/send-confirmation", () => ({ startNewsletter: jest.fn(async () => undefined) }));

import { submitEnquiry } from "./enquiry";
import { enquirySchema } from "@/lib/enquiry/schema";
import { signStartedAt } from "@/lib/security/signed-time";

function makeForm(overrides: Record<string, string> = {}) {
  const form = new FormData();
  Object.entries({ name: "Asha Sharma", phone: "+91 9876543210", email: "asha@example.com", projectType: "office", city: "Noida", budget: "25-50-lakh", message: "New office project", ...overrides }).forEach(([key, value]) => form.set(key, value));
  form.set("startedAt", signStartedAt(Date.now() - 4_000));
  return form;
}

describe("enquiry schema and action", () => {
  beforeEach(() => { process.env.NEWSLETTER_TOKEN_SECRET = "test-secret"; process.env.RESEND_API_KEY = "test-key"; process.env.LEADS_TO_EMAIL = "leads@example.com"; process.env.EMAIL_FROM = "Braham <hello@example.com>"; mockSend.mockReset().mockResolvedValue({ error: null }); });

  it("accepts valid enquiry fields and rejects invalid Indian numbers", () => {
    expect(enquirySchema.safeParse({ name: "Asha Sharma", phone: "9876543210", projectType: "office", city: "Noida", budget: "25-50-lakh" }).success).toBe(true);
    expect(enquirySchema.safeParse({ name: "A", phone: "123", projectType: "other", city: "Noida", budget: "above-5-crore" }).success).toBe(false);
    expect(enquirySchema.safeParse({ name: "Asha Sharma", phone: "9876543210", projectType: "site-visit", city: "Noida", budget: "25-50-lakh" }).success).toBe(true);
  });
  it("sends a lead email and returns success", async () => {
    await expect(submitEnquiry({ ok: false }, makeForm())).resolves.toEqual({ ok: true });
    expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({ to: "leads@example.com", replyTo: "asha@example.com" }));
  });
  it("silently accepts honeypot submissions without sending mail", async () => {
    await expect(submitEnquiry({ ok: false }, makeForm({ website: "bot" }))).resolves.toEqual({ ok: true });
    expect(mockSend).not.toHaveBeenCalled();
  });
  it("rejects submissions before the three second threshold", async () => {
    const form = makeForm(); form.set("startedAt", signStartedAt(Date.now() - 1_000));
    await expect(submitEnquiry({ ok: false }, form)).resolves.toMatchObject({ ok: false, message: expect.stringContaining("wait") });
    expect(mockSend).not.toHaveBeenCalled();
  });
  it("returns a safe message when the mail provider fails", async () => {
    mockSend.mockResolvedValue({ error: new Error("provider secret") });
    const result = await submitEnquiry({ ok: false }, makeForm());
    expect(result).toMatchObject({ ok: false, message: expect.stringContaining("couldn't send") });
    expect(result.message).not.toContain("provider secret");
    expect(result.message).toContain("+91 89203 72862");
  });
});
