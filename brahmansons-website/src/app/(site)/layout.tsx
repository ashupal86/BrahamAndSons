import type { Metadata } from "next";
import { GoogleAnalytics } from "@next/third-parties/google";
import { SiteShell } from "@/components/site-shell";
import { Splash } from "@/components/site/splash";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { absoluteImageUrl } from "@/lib/sanity/image";
import { gambetta, switzer } from "../fonts";
import "../globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const title = settings.defaultSeo?.title || settings.name;
  const description = settings.defaultSeo?.description || settings.tagline || "";
  const og = settings.defaultSeo?.ogImage;
  return {
    metadataBase: new URL(siteUrl),
    title: { default: title, template: settings.titleTemplate || "%s" },
    description,
    ...(settings.googleSiteVerification || process.env.GOOGLE_SITE_VERIFICATION ? { verification: { google: settings.googleSiteVerification ?? process.env.GOOGLE_SITE_VERIFICATION } } : {}),
    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      locale: "en_IN",
      siteName: settings.name,
      ...(og ? { images: [{ url: absoluteImageUrl(og.url), alt: og.alt }] } : {}),
    },
  };
}

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-IN" className={`${gambetta.variable} ${switzer.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(!sessionStorage.getItem('bs_splash_seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.dataset.splash='on';sessionStorage.setItem('bs_splash_seen','1')}}catch(e){}",
          }}
        />
      </head>
      <body>
        <Splash tagline={(await getSiteSettings()).heroHeadline.join(" ")} />
        <SiteShell>{children}</SiteShell>
      </body>
      {process.env.NEXT_PUBLIC_GA_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID} />}
    </html>
  );
}
