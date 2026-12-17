"use client";
import { useActionState } from "react";
import { subscribe, type NewsletterState } from "@/app/actions/newsletter";
const initialState: NewsletterState = { ok: false };
export function NewsletterForm() {
  const [state, action, pending] = useActionState(subscribe, initialState);
  if (state.ok) return <p role="status">Check your inbox for a confirmation link.</p>;
  return <form action={action}><p><label htmlFor="newsletter-email">Email address</label><input id="newsletter-email" name="email" type="email" required /></p><p><label><input name="consent" type="checkbox" required /> Send me new projects and design notes, about once a month. I can unsubscribe any time.</label></p>{state.message && <p role="alert">{state.message}</p>}<button type="submit" disabled={pending}>Subscribe</button></form>;
}
