const mockSend = jest.fn();
const mockCreateContact = jest.fn();
jest.mock("resend", () => ({ Resend: jest.fn().mockImplementation(() => ({ emails: { send: mockSend }, contacts: { create: mockCreateContact } })) }));
jest.mock("@/lib/sanity/fetch", () => ({ getSiteSettings: jest.fn(async () => null) }));

import { confirmNewsletter, subscribe } from "./newsletter";
import { signNewsletterToken, verifyNewsletterToken } from "@/lib/newsletter/token";

describe("newsletter double opt-in", () => {
  beforeEach(() => { process.env.NEWSLETTER_TOKEN_SECRET = "test-secret"; process.env.RESEND_API_KEY = "test-key"; process.env.EMAIL_FROM = "Braham <hello@example.com>"; process.env.RESEND_AUDIENCE_ID = "audience"; mockSend.mockReset().mockResolvedValue({ error: null }); mockCreateContact.mockReset().mockResolvedValue({ error: null }); });

  it("verifies a valid token and rejects tampered or expired tokens", () => {
    const token = signNewsletterToken({ email: "reader@example.com", exp: Date.now() + 60_000 });
    expect(verifyNewsletterToken(token)?.email).toBe("reader@example.com");
    expect(verifyNewsletterToken(`${token}x`)).toBeNull();
    expect(verifyNewsletterToken(signNewsletterToken({ email: "reader@example.com", exp: Date.now() - 1 }))).toBeNull();
  });
  it("sends a confirmation email only after consent", async () => {
    const form = new FormData(); form.set("email", "reader@example.com"); form.set("consent", "on");
    await expect(subscribe({ ok: false }, form)).resolves.toEqual({ ok: true });
    expect(mockSend).toHaveBeenCalledWith(expect.objectContaining({ to: "reader@example.com", subject: expect.stringContaining("Confirm") }));
  });
  it("does not subscribe without consent", async () => {
    const form = new FormData(); form.set("email", "reader@example.com");
    await expect(subscribe({ ok: false }, form)).resolves.toMatchObject({ ok: false });
    expect(mockSend).not.toHaveBeenCalled();
  });
  it("returns a safe result when Resend cannot send confirmation", async () => {
    mockSend.mockResolvedValue({ error: new Error("provider secret") });
    const form = new FormData(); form.set("email", "reader@example.com"); form.set("consent", "on");
    await expect(subscribe({ ok: false }, form)).resolves.toMatchObject({ ok: false, message: expect.not.stringContaining("provider secret") });
  });
  it("adds a contact only after a valid confirmation", async () => {
    const token = signNewsletterToken({ email: "reader@example.com", exp: Date.now() + 60_000 });
    await expect(confirmNewsletter(token)).resolves.toBe(true);
    expect(mockCreateContact).toHaveBeenCalledWith({ email: "reader@example.com", unsubscribed: false, audienceId: "audience" });
    await expect(confirmNewsletter("invalid")).resolves.toBe(false);
  });
});
