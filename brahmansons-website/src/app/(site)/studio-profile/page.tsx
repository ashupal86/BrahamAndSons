import type { Metadata } from "next";
import { ContentImage } from "@/components/content-image";
import { PageHeader } from "@/components/site/page-header";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { formatNumber } from "@/lib/content/labels";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    title: "Studio",
    description: "Braham & Sons is an architecture and interior design studio in Greater Noida, led by founder Dhirendra Kumar Thakur.",
    path: "/studio-profile",
  });
}

export default async function StudioProfilePage() {
  const settings = await getSiteSettings();
  const { founder } = settings;
  return (
    <main id="main">
      <PageHeader title="The studio" intro={settings.intro} />
      {founder && (
        <section aria-labelledby="founder-title" className="container-page grid gap-10 md:grid-cols-12">
          {founder.photo && (
            <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
              <ContentImage image={founder.photo} fill preload sizes="(max-width: 768px) 100vw, 40vw" />
            </div>
          )}
          <div className="md:col-span-6 md:col-start-7 md:self-end">
            <h2 id="founder-title" className="text-4xl md:text-[56px]">{founder.name}</h2>
            <p className="mt-1 text-shadow">{founder.role}</p>
            <p className="mt-8 text-lg leading-relaxed md:text-xl">{founder.bio}</p>
          </div>
        </section>
      )}
      {settings.stats?.length ? (
        <section aria-label="The studio in numbers" className="container-page mt-24">
          <dl className="grid grid-cols-2 border-t border-obsidian md:grid-cols-4">
            {settings.stats.map((s) => (
              <div key={s.label} className="py-8">
                <dd className="tabular whitespace-nowrap font-display text-4xl md:text-5xl">{s.value > 100_000 ? formatNumber(s.value, true) : formatNumber(s.value)}<span className="ml-1 text-2xl text-shadow md:text-3xl">{s.value > 100_000 ? "" : s.unit}</span></dd>
                <dt className="mt-1 text-sm text-shadow">{s.value > 100_000 ? `${s.unit} ${s.label}`.trim() : s.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      ) : null}
      {settings.areasServed?.length ? (
        <section aria-labelledby="areas-title" className="container-page mt-16">
          <h2 id="areas-title" className="text-3xl">Where we work</h2>
          <p className="mt-4 text-lg text-shadow">{settings.areasServed.join(", ")}.</p>
        </section>
      ) : null}
    </main>
  );
}
