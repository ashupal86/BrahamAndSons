"use client";

import { useActionState } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ChevronDown } from "lucide-react";

const initialState: EnquiryState = { ok: false, errors: {} };

const projectTypes = [
  ["home", "Home"],
  ["office", "Office"],
  ["hospitality", "Café or restaurant"],
  ["retail", "Retail"],
  ["commercial-building", "Commercial building"],
  ["site-visit", "Site visit"],
  ["other", "Something else"],
] as const;
const budgets = [
  ["under-25-lakh", "Under ₹25 lakh"],
  ["25-50-lakh", "₹25–50 lakh"],
  ["50-lakh-1-crore", "₹50 lakh – ₹1 crore"],
  ["1-5-crore", "₹1–5 crore"],
  ["above-5-crore", "Above ₹5 crore"],
] as const;

const field = "h-12 rounded-sm bg-makrana text-base";
const selectClass = cn(
  field,
  "w-full appearance-none border border-input px-3 pr-10 outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40",
);

export function EnquiryFormClient({ startedAt, whatsapp, projectType }: { startedAt: string; whatsapp: string; projectType?: string }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState);

  if (state.ok) {
    return (
      <div role="status" className="border-t border-foreground pt-6">
        <p className="font-display text-3xl">Enquiry sent.</p>
        <p className="mt-2 text-muted-foreground">We&apos;ll call you within one working day.</p>
      </div>
    );
  }

  const err = (name: string) => state.errors?.[name];
  const describedBy = (name: string) => (err(name) ? `${name}-error` : undefined);

  return (
    <form action={action} className="grid gap-x-6 gap-y-5 md:grid-cols-2" noValidate={false}>
      {state.message && (
        <p role="alert" className="text-destructive md:col-span-2">
          {state.message}
        </p>
      )}
      <div className="space-y-2">
        <Label htmlFor="enquiry-name">Name</Label>
        <Input id="enquiry-name" name="name" autoComplete="name" required minLength={2} maxLength={80} className={field} aria-invalid={!!err("name")} aria-describedby={describedBy("name")} />
        <FieldError name="name" message={err("name")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-phone">Mobile number</Label>
        <Input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required className={field} aria-invalid={!!err("phone")} aria-describedby={describedBy("phone")} />
        <FieldError name="phone" message={err("phone")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-type">Project type</Label>
        <div className="relative"><select id="enquiry-type" name="projectType" required defaultValue={projectType === "site-visit" ? "site-visit" : ""} className={selectClass} aria-invalid={!!err("projectType")} aria-describedby={describedBy("projectType")}>
          <option value="" disabled>Choose one</option>
          {projectTypes.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select><ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2" /></div>
        <FieldError name="projectType" message={err("projectType")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-city">City</Label>
        <Input id="enquiry-city" name="city" autoComplete="address-level2" required className={field} aria-invalid={!!err("city")} aria-describedby={describedBy("city")} />
        <FieldError name="city" message={err("city")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-budget">Budget</Label>
        <div className="relative"><select id="enquiry-budget" name="budget" required defaultValue="" className={selectClass} aria-invalid={!!err("budget")} aria-describedby={describedBy("budget")}>
          <option value="" disabled>Choose a range</option>
          {budgets.map(([value, label]) => (
            <option key={value} value={value}>{label}</option>
          ))}
        </select><ChevronDown aria-hidden className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2" /></div>
        <FieldError name="budget" message={err("budget")} />
      </div>
      <div className="space-y-2">
        <Label htmlFor="enquiry-email">Email (optional)</Label>
        <Input id="enquiry-email" name="email" type="email" autoComplete="email" className={field} aria-invalid={!!err("email")} aria-describedby={describedBy("email")} />
        <FieldError name="email" message={err("email")} />
      </div>
      <div className="space-y-2 md:col-span-2">
        <Label htmlFor="enquiry-message">About the space (optional)</Label>
        <Textarea id="enquiry-message" name="message" maxLength={2000} rows={4} className="rounded-sm bg-makrana text-base" aria-describedby={describedBy("message")} />
        <FieldError name="message" message={err("message")} />
      </div>
      <label className="flex items-start gap-3 text-sm text-muted-foreground md:col-span-2">
        <input type="checkbox" name="newsletterOptIn" className="mt-0.5 size-4 accent-teak" />
        <span>Also send me new projects and design notes, about once a month.</span>
      </label>
      <div aria-hidden="true" hidden>
        <label htmlFor="enquiry-website">Leave blank</label>
        <input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <input type="hidden" name="startedAt" value={startedAt} />
      <div className="flex flex-wrap items-center gap-4 md:col-span-2">
        <Button type="submit" size="xl" disabled={pending}>
          {pending ? "Sending…" : "Send enquiry"}
        </Button>
        <a
          href={`https://wa.me/${whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hello, I'd like to discuss a project.")}`}
          target="_blank"
          rel="noreferrer"
          className={cn(buttonVariants({ variant: "outline", size: "xl" }), "bg-transparent")}
        >
          Message us on WhatsApp
        </a>
      </div>
    </form>
  );
}

function FieldError({ name, message }: { name: string; message?: string }) {
  return message ? (
    <p id={`${name}-error`} className="text-sm text-destructive">
      {message}
    </p>
  ) : null;
}
