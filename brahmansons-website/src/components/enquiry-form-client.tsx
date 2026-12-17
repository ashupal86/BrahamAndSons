"use client";
import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";

const initialState: EnquiryState = { ok: false, errors: {} };
export function EnquiryFormClient({ startedAt, whatsapp }: { startedAt: string; whatsapp: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState);
  if (state.ok) return <p role="status">Enquiry sent. We&apos;ll call you within one working day.</p>;
  const error = (name: string) => state.errors?.[name] ? <p id={`${name}-error`}>{state.errors[name]}</p> : undefined;
  return <form action={action}>
    {state.message && <p role="alert">{state.message}</p>}
    <p><label htmlFor="enquiry-name">Name</label><input id="enquiry-name" name="name" required minLength={2} maxLength={80} aria-describedby={state.errors?.name ? "name-error" : undefined} />{error("name")}</p>
    <p><label htmlFor="enquiry-phone">Indian mobile number</label><input id="enquiry-phone" name="phone" type="tel" required aria-describedby={state.errors?.phone ? "phone-error" : undefined} />{error("phone")}</p>
    <p><label htmlFor="enquiry-email">Email (optional)</label><input id="enquiry-email" name="email" type="email" aria-describedby={state.errors?.email ? "email-error" : undefined} />{error("email")}</p>
    <p><label htmlFor="enquiry-type">Project type</label><select id="enquiry-type" name="projectType" required defaultValue=""><option value="" disabled>Select a type</option>{["home", "office", "hospitality", "retail", "commercial-building", "other"].map(value => <option value={value} key={value}>{value.replaceAll("-", " ")}</option>)}</select>{error("projectType")}</p>
    <p><label htmlFor="enquiry-city">Project city</label><input id="enquiry-city" name="city" required aria-describedby={state.errors?.city ? "city-error" : undefined} />{error("city")}</p>
    <p><label htmlFor="enquiry-budget">Budget range</label><select id="enquiry-budget" name="budget" required defaultValue="" aria-describedby={state.errors?.budget ? "budget-error" : undefined}><option value="" disabled>Select a range</option>{["under-25-lakh", "25-50-lakh", "50-lakh-1-crore", "1-5-crore", "above-5-crore"].map(value => <option key={value} value={value}>{value.replaceAll("-", " ")}</option>)}</select>{error("budget")}</p>
    <p><label htmlFor="enquiry-message">Tell us about your project</label><textarea id="enquiry-message" name="message" maxLength={2000} aria-describedby={state.errors?.message ? "message-error" : undefined} />{error("message")}</p>
    <p><label><input type="checkbox" name="newsletterOptIn" /> Send me new projects and design notes, about once a month.</label></p>
    <div aria-hidden="true" hidden><label htmlFor="enquiry-website">Leave blank</label><input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <input type="hidden" name="startedAt" value={startedAt} />
    <button type="submit" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}</button>
    <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`} target="_blank" rel="noreferrer">Message us on WhatsApp</a>
  </form>;
}
