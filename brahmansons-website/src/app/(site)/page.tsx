import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { EnquiryForm } from "@/components/enquiry-form";
import { ContentImage } from "@/components/content-image";
import { Hero } from "@/components/site/hero";
import { ProjectCard } from "@/components/site/project-card";
import { ScrollStory } from "@/components/site/scroll-story";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getFeaturedProjects, getServices, getSiteSettings, getTestimonials } from "@/lib/sanity/fetch";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  const [settings, projects, services, testimonials] = await Promise.all([
    getSiteSettings(),
    getFeaturedProjects(),
    getServices(),
    getTestimonials(),
  ]);
  const [heroProject, ...rest] = projects;
  const grid = rest.slice(0, 4);
  const founder = settings.founder;

  return (
    <main id="main">
      <Hero settings={settings} image={heroProject?.cover} />

      {grid.length > 0 && (
        <section aria-labelledby="work-title" className="container-page mt-20 md:mt-32">
          <SectionHeading id="work-title" title="Selected work" link={{ href: "/work", label: "All work" }} />
          <ul className="grid gap-x-8 gap-y-14 md:grid-cols-12">
            {grid.map((project, i) => (
              <li key={project._id} className={i % 3 === 0 ? "md:col-span-7" : "md:col-span-5 md:mt-24"}>
                <ProjectCard
                  project={project}
                  aspect={i % 3 === 0 ? "aspect-[4/3]" : "aspect-[4/5]"}
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="mt-24 md:mt-40">
        <ScrollStory projects={projects} />
      </div>

      {settings.intro && (
        <section aria-labelledby="studio-title" className="container-page mt-24 grid gap-10 md:mt-40 md:grid-cols-12">
          <h2 id="studio-title" className="text-3xl leading-tight md:col-span-5 md:text-[44px]">
            Structural integrity and aesthetic finesse, in one team.
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground md:col-span-6 md:col-start-7 md:text-xl">{settings.intro}</p>
        </section>
      )}

      {services.length > 0 && (
        <section aria-labelledby="services-title" className="container-page mt-20 md:mt-28">
          <SectionHeading id="services-title" title="What we do" link={{ href: "/services", label: "All services" }} />
          <ul className="grid md:grid-cols-2">
            {services.map((service, i) => (
              <li key={service._id} className={`border-b border-border py-8 md:py-10 ${i % 2 === 0 ? "md:pr-10" : "md:border-l md:pl-10"}`}>
                <h3 className="text-2xl md:text-3xl">
                  <Link href={`/services#${service.slug}`} className="hover:text-oak">{service.title}</Link>
                </h3>
                <p className="mt-3 max-w-[48ch] text-muted-foreground">{service.summary}</p>
              </li>
            ))}
          </ul>
        </section>
      )}

      {founder && (
        <section aria-labelledby="founder-title" className="mt-24 bg-limewash py-20 md:mt-40 md:py-28">
          <div className="container-page grid items-center gap-10 md:grid-cols-12">
            {founder.photo && (
              <div className="relative aspect-[4/5] overflow-hidden md:col-span-5">
                <ContentImage image={founder.photo} fill sizes="(max-width: 768px) 100vw, 40vw" />
              </div>
            )}
            <div className="md:col-span-6 md:col-start-7">
              <h2 id="founder-title" className="text-3xl leading-tight md:text-[44px]">Meet the founder</h2>
              <p className="mt-6 text-lg leading-relaxed md:text-xl">{founder.bio}</p>
              <p className="mt-8 font-display text-2xl">{founder.name}</p>
              <p className="text-muted-foreground">{founder.role}</p>
            </div>
          </div>
        </section>
      )}

      {(settings.clients?.length || testimonials.length) ? (
        <section aria-labelledby="clients-title" className="container-page mt-24 md:mt-32">
          <SectionHeading id="clients-title" title="Trusted by" />
          {settings.clients?.length ? (
            <ul className="flex flex-wrap items-center gap-x-14 gap-y-8">
              {settings.clients.map((client) => (
                <li key={client.name}>
                  {client.logo ? (
                    <Image
                      src={client.logo.url}
                      alt={client.logo.alt || client.name}
                      width={client.logo.width}
                      height={client.logo.height}
                      className="h-12 w-auto opacity-80 grayscale md:h-14"
                    />
                  ) : (
                    <span className="font-display text-2xl">{client.name}</span>
                  )}
                </li>
              ))}
            </ul>
          ) : null}
          {testimonials.length > 0 && (
            <ul className="mt-14 grid gap-10 md:grid-cols-3">
              {testimonials.map((t) => (
                <li key={t._id}>
                  <figure className="border-t border-foreground pt-6">
                    <blockquote className="font-display text-xl leading-snug md:text-2xl">“{t.quote}”</blockquote>
                    <figcaption className="mt-4 text-sm text-muted-foreground">
                      {t.name}
                      {t.role ? `, ${t.role}` : ""}
                    </figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          )}
        </section>
      ) : null}

      <section aria-labelledby="contact-title" className="container-page mt-24 grid gap-12 md:mt-40 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 id="contact-title" className="text-4xl leading-tight md:text-[56px]">Tell us about your space</h2>
          <p className="mt-6 text-muted-foreground">
            We serve {settings.areasServed?.slice(0, 4).join(", ")} and projects across India. Expect a call within one working day.
          </p>
          <Link href={`tel:${settings.phone.replace(/\s/g, "")}`} className={`${buttonVariants({ variant: "link" })} mt-4 px-0 text-oak`}>
            Or call {settings.phone}
          </Link>
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <Suspense fallback={<div className="h-[520px]" aria-hidden />}>
            <EnquiryForm />
          </Suspense>
        </div>
      </section>
    </main>
  );
}
