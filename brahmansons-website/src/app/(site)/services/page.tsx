import type { Metadata } from "next";
import Link from "next/link";
import { PortableContent } from "@/components/portable-content";
import { PageHeader } from "@/components/site/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getServices } from "@/lib/sanity/fetch";
import { routeMetadata } from "@/lib/seo/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return routeMetadata({
    title: "Services",
    description: "Commercial architecture, luxury interior design, design and build, and project consultancy from Braham & Sons.",
    path: "/services",
  });
}

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <main id="main">
      <PageHeader title="Services" intro="From the first feasibility study to the day we hand over the keys." />
      <div className="container-page">
        <ul className="border-t border-foreground">
          {services.map((service) => (
            <li key={service._id} id={service.slug} className="grid scroll-mt-24 gap-4 border-b border-border py-10 md:grid-cols-12 md:py-14">
              <h2 className="text-3xl md:col-span-5 md:text-[44px]">{service.title}</h2>
              <div className="text-lg text-muted-foreground md:col-span-6 md:col-start-7">
                <p>{service.summary}</p>
                <PortableContent value={service.body} />
              </div>
            </li>
          ))}
        </ul>
        <div className="mt-16">
          <Link href="/contact" className={buttonVariants({ size: "xl" })}>Request a consultation</Link>
        </div>
      </div>
    </main>
  );
}
