"use client";

import { useActionState } from "react";
import { subscribe, type NewsletterState } from "@/app/actions/newsletter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

const initialState: NewsletterState = { ok: false };

export function NewsletterForm({ tone = "light" }: { tone?: "light" | "dark" }) {
  const [state, action, pending] = useActionState(subscribe, initialState);
  const dark = tone === "dark";
  if (state.ok) {
    return (
      <p role="status" className="text-lg">
        Check your inbox for a confirmation link.
      </p>
    );
  }
  return (
    <form action={action} className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor={`newsletter-email-${tone}`}>Email address</Label>
        <div className="flex gap-2">
          <Input
            id={`newsletter-email-${tone}`}
            name="email"
            type="email"
            autoComplete="email"
            required
            className={cn("h-12 rounded-sm", dark && "border-makrana/30 bg-transparent text-makrana placeholder:text-makrana/50")}
          />
          <Button type="submit" size="xl" disabled={pending} className={cn(dark && "bg-makrana text-charcoal hover:bg-limewash")}>
            {pending ? "Subscribing…" : "Subscribe"}
          </Button>
        </div>
      </div>
      <label className={cn("flex items-start gap-3 text-sm", dark ? "text-makrana/80" : "text-muted-foreground")}>
        <input name="consent" type="checkbox" required className="mt-0.5 size-4 accent-teak" />
        <span>Send me new projects and design notes, about once a month. I can unsubscribe any time.</span>
      </label>
      {state.message && (
        <p role="alert" className="text-sm text-destructive">
          {state.message}
        </p>
      )}
    </form>
  );
}
