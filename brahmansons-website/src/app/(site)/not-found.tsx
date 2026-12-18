import Link from "next/link";
import { DraftingTable } from "@/components/graphics/illustrations";

export default function NotFound() {
  return <main id="main" className="container-page grid min-h-[65svh] content-center justify-items-start py-16">
    <DraftingTable className="mb-8 h-40 w-40 text-teak" />
    <h1 className="mt-3 max-w-xl text-4xl leading-tight md:text-6xl">This page isn&apos;t on the drawings</h1>
    <p className="mt-4 max-w-lg leading-relaxed text-shadow">The page may have moved or the address may be wrong. Let&apos;s get you back to the studio.</p>
    <div className="mt-7 flex flex-wrap gap-5"><Link href="/" className="inline-flex min-h-12 items-center bg-obsidian px-6 text-makrana">Back to home</Link><Link href="/work" className="inline-flex min-h-12 items-center text-teak underline underline-offset-4">See our work</Link></div>
  </main>;
}
