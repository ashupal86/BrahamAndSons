"use client";

import { sendGAEvent } from "@next/third-parties/google";
import { useActionState, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { submitEnquiry, type EnquiryState } from "@/app/actions/enquiry";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const initialState: EnquiryState = { ok: false, errors: {} };
const types = [["office", "Office"], ["coworking", "Coworking"], ["hospitality", "Café / restaurant"], ["retail", "Institutional"], ["home", "Residential"], ["other", "Other"], ["site-visit", "Site visit only"]];
const cities = ["Noida", "Greater Noida", "Delhi", "Gurugram", "Ghaziabad", "Faridabad", "Other"];
const field = "h-12 w-full rounded-sm border border-input bg-makrana px-3 text-base outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/40";
const labels: Record<string, string> = Object.fromEntries(types);
const subscribeHydration = (onChange: () => void) => { onChange(); return () => {}; };

export function EnquiryFormClient({ startedAt, whatsapp, phone, projectType, projectSlug, projectTitle, sourcePath = "", showTalkLine = true }: { startedAt: string; whatsapp: string; phone: string; projectType?: string; projectSlug?: string; projectTitle?: string; sourcePath?: string; showTalkLine?: boolean }) {
  const [state, action, pending] = useActionState(submitEnquiry, initialState);
  const enhanced = useSyncExternalStore(subscribeHydration, () => true, () => false);
  const [step, setStep] = useState(projectType ? 1 : 0);
  const [values, setValues] = useState({ projectType: projectType ?? "", city: "", cityOther: "", name: "", phone: "+91 " });
  const [validation, setValidation] = useState("");
  const firstStep = useRef(step);
  useEffect(() => {
    // Move focus only when the visitor changes step, never on first render (that scrolls the page to the form).
    if (step === firstStep.current) return;
    firstStep.current = -1;
    document.querySelector<HTMLElement>(`[data-step-heading="${step}"]`)?.focus();
  }, [step]);
  useEffect(() => {
    if (state.ok && process.env.NEXT_PUBLIC_GA_ID) sendGAEvent("event", "generate_lead", { project_type: projectType ?? values.projectType, source_path: sourcePath });
  }, [state.ok]); // eslint-disable-line react-hooks/exhaustive-deps -- fire once per successful submit
  if (state.ok) return <div role="status" className="border-t border-foreground pt-6"><p className="font-display text-3xl">Enquiry sent.</p><p className="mt-2 text-shadow">We&apos;ll call you within one working day.</p></div>;

  const total = projectType ? 3 : 4;
  const actualStep = projectType ? Math.max(step, 1) : step + 1;
  const progress = (actualStep / total) * 100;
  const err = state.errors?.["projectType"] ?? state.errors?.city ?? state.errors?.name ?? state.errors?.phone;
  const update = (key: keyof typeof values, value: string) => setValues((current) => ({ ...current, [key]: value }));
  const advance = () => {
    const typeStep = projectType ? -1 : 0;
    const cityStep = projectType ? 1 : 1;
    const nameStep = projectType ? 2 : 2;
    const error = step === typeStep && !values.projectType ? "Choose an option to continue." : step === cityStep && (!values.city || (values.city === "Other" && values.cityOther.trim().length < 2)) ? "Choose or enter where the site is." : step === nameStep && values.name.trim().length < 2 ? "Enter your name (at least 2 characters)." : "";
    if (error) { setValidation(error); return; }
    setValidation(""); setStep((current) => current + 1);
  };
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    if (!enhanced) return;
    if (step < (projectType ? 2 : 3)) { event.preventDefault(); advance(); return; }
    if (values.phone.replace(/\D/g, "").replace(/^91/, "").length !== 10) { event.preventDefault(); setValidation("Enter a valid Indian mobile number."); }
  };
  const fieldError = validation || err;
  const active = !enhanced ? null : step;
  const stepWrap = (index: number, children: React.ReactNode) => <div className={cn("space-y-4", !enhanced && index !== (projectType ? 1 : 0) && "enquiry-step-later", active !== null && active !== index && "hidden")} aria-hidden={active !== null && active !== index}>{children}</div>;
  const chip = (value: string, label: string, selected: boolean, onClick: () => void) => <button key={value} type="button" onClick={onClick} className={cn("min-h-12 max-w-full rounded-sm border px-4 py-2 text-left", selected ? "border-teak bg-teak text-makrana" : "border-obsidian/30 bg-makrana hover:border-teak")} aria-pressed={selected}>{label}</button>;

  return <form action={action} onSubmit={submit} className="grid min-w-0 max-w-full gap-5" noValidate>
    {state.message && <p role="alert" className="text-error">{state.message}</p>}
    {enhanced && <div role="status" aria-live="polite" aria-label={`Step ${actualStep} of ${total}`}><div className="flex justify-between text-sm"><span>Step {actualStep} of {total}</span>{step > (projectType ? 1 : 0) && <button type="button" className="underline underline-offset-4" onClick={() => { setValidation(""); setStep((value) => Math.max(projectType ? 1 : 0, value - 1)); }}>Back</button>}</div><div className="mt-2 h-1 bg-obsidian/15"><div className="h-full bg-teak transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${progress}%` }} /></div></div>}
    {(enhanced && (projectType || step >= 2)) && <div className="flex flex-wrap gap-2 text-sm">{(projectType ? [["projectType", projectType === "site-visit" ? "Site visit only" : labels[projectType] ?? projectType]] : [["projectType", labels[values.projectType]]]).concat([["city", values.city === "Other" ? values.cityOther : values.city]]).filter(([, value]) => value).map(([key, value]) => <button key={key} type="button" aria-pressed={key === "projectType"} className="max-w-full rounded-full border border-obsidian/25 px-3 py-1" onClick={() => { setStep(key === "projectType" ? 0 : 1); setValidation(""); }}>{value} · Change</button>)}</div>}
    {stepWrap(0, <><h3 data-step-heading={step === 0 ? 0 : undefined} tabIndex={-1} className="text-xl outline-none">What are you planning?</h3>{enhanced && <input type="hidden" name="projectType" value={values.projectType} />}{!enhanced ? <select name="projectType" aria-label="What are you planning?" value={values.projectType} onChange={(event) => update("projectType", event.target.value)} className={field} required><option value="">Choose one</option>{types.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select> : <div className="flex max-w-full flex-wrap gap-2">{types.map(([value, label]) => chip(value, label, values.projectType === value, () => { update("projectType", value); setValidation(""); window.setTimeout(() => setStep((current) => current + 1), 150); }))}</div>}</>)}
    {stepWrap(1, <><h3 data-step-heading={step === 1 ? 1 : undefined} tabIndex={-1} className="text-xl outline-none">Where is the site?</h3>{enhanced && <input type="hidden" name="city" value={values.city === "Other" ? values.cityOther : values.city} />}{!enhanced ? <select name="city" aria-label="Where is the site?" value={values.city} onChange={(event) => update("city", event.target.value)} className={field} required><option value="">Choose one</option>{cities.map((city) => <option key={city}>{city}</option>)}</select> : <div className="flex max-w-full flex-wrap gap-2">{cities.map((city) => chip(city, city, values.city === city, () => { update("city", city); setValidation(""); if (city !== "Other") window.setTimeout(() => setStep((current) => current + 1), 150); }))}</div>}{(!enhanced || values.city === "Other") && <Input name="cityOther" aria-label="Enter your city" value={values.cityOther} onChange={(event) => update("cityOther", event.target.value)} maxLength={100} className={field} required={enhanced || values.city === "Other"} />}</>)}
    {stepWrap(2, <><h3 data-step-heading={step === 2 ? 2 : undefined} tabIndex={-1} className="text-xl outline-none">Your name</h3><Input name="name" aria-label="Your name" autoComplete="name" value={values.name} onChange={(event) => update("name", event.target.value)} required minLength={2} maxLength={80} className={field} /></>)}
    {stepWrap(3, <><h3 data-step-heading={step === 3 ? 3 : undefined} tabIndex={-1} className="text-xl outline-none">Your mobile number</h3><label htmlFor="enquiry-phone" className="block text-sm">Mobile / WhatsApp</label><Input id="enquiry-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={(event) => update("phone", event.target.value)} required className={field} /></>)}
    {enhanced && fieldError && <p role="alert" className="text-sm text-error">{fieldError}</p>}
    {!enhanced && <p className="text-sm text-shadow">Questions 1–4. Choose a project type and location, then add your name and mobile number.</p>}
    <div aria-hidden="true" hidden><label htmlFor="enquiry-website">Leave blank</label><input id="enquiry-website" name="website" tabIndex={-1} autoComplete="off" /></div>
    <input type="hidden" name="startedAt" value={startedAt} /><input type="hidden" name="sourcePath" value={sourcePath} /><input type="hidden" name="projectSlug" value={projectSlug ?? ""} />
    {projectTitle && <p className="sr-only">Enquiring about {projectTitle}</p>}
    {enhanced && step < (projectType ? 2 : 3) ? <Button type="button" size="xl" className="btn-primary w-full max-w-[360px]" onClick={advance}>Next</Button> : <Button type="submit" size="xl" className="btn-primary w-full max-w-[360px]" disabled={pending}>{pending ? "Sending…" : "Send enquiry"}</Button>}
    {showTalkLine && <p className="text-sm">Prefer to talk? <a href={`tel:${phone.replace(/[^+\d]/g, "")}`} className="underline underline-offset-4">Call {phone}</a> or <a href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="underline underline-offset-4">WhatsApp us</a></p>}
  </form>;
}
