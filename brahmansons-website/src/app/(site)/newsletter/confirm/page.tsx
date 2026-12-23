import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { confirmNewsletter } from "@/app/actions/newsletter";
import { routeMetadata } from "@/lib/seo/metadata";
export async function generateMetadata(): Promise<Metadata> { return { ...(await routeMetadata({ path: "/newsletter/confirm", fallback: { title: "Newsletter confirmation", description: "Confirm your Braham & Sons newsletter subscription." } })), robots: { index: false, follow: false } }; }
async function ConfirmationResult({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  const { token } = await searchParams;
  const confirmed = token && typeof token === "string" ? await confirmNewsletter(token) : false;
  return <main id="main" className="container-page py-24 md:py-40"><h1 className="max-w-[20ch] text-5xl md:text-7xl">{confirmed ? "You’re subscribed." : "This link has expired. Subscribe again to get a new one."}</h1>{!confirmed && <p className="mt-6 text-lg"><Link href="/" className="text-teak underline underline-offset-4">Return to the homepage</Link> to subscribe again.</p>}</main>;
}
export default function NewsletterConfirmPage({ searchParams }: { searchParams: Promise<{ token?: string | string[] }> }) {
  return <Suspense fallback={<main id="main" className="container-page py-24 md:py-40"><h1 className="max-w-[20ch] text-5xl md:text-7xl">Checking your confirmation…</h1></main>}><ConfirmationResult searchParams={searchParams} /></Suspense>;
}
