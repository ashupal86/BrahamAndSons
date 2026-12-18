import type { Metadata } from "next";
import { SiteShell } from "@/components/site-shell";
import NotFound from "./(site)/not-found";
import { gambetta, switzer } from "./fonts";
import "./globals.css";

export const metadata: Metadata = { title: "Page not found | Braham & Sons" };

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
