import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import NotFound from "./(site)/not-found";
import { gambetta, switzer } from "./fonts";
import "./globals.css";

import { getSiteSettings } from "@/lib/sanity/fetch";

export async function generateMetadata(): Promise<Metadata> {
  const { titleTemplate, name } = await getSiteSettings();
  return { title: (titleTemplate || `%s | ${name}`).replace("%s", "Page not found") };
}

/** Unmatched URLs skip the (site) layout because the app has two root layouts (site + /studio). */
export default function GlobalNotFound() {
  return (
    <html lang="en-IN" className={`${gambetta.variable} ${switzer.variable}`}>
      <body>
        <SiteShell><NotFound /></SiteShell>
      </body>
    </html>
  );
}
