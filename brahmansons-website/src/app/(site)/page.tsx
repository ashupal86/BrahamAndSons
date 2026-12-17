import Link from "next/link";
import { EnquiryForm } from "@/components/enquiry-form";
import { NewsletterForm } from "@/components/newsletter-form";
import { ContentImage } from "@/components/content-image";
import { getFeaturedProjects, getServices, getSiteSettings, getTestimonials } from "@/lib/sanity/fetch";
import type { Metadata } from "next";
import { Suspense } from "react";

export const metadata: Metadata = { alternates: { canonical: "/" } };
const number = new Intl.NumberFormat("en-IN");
export default async function HomePage() {
  const [settings, projects, services, testimonials] = await Promise.all([getSiteSettings(), getFeaturedProjects(), getServices(), getTestimonials()]);
  return <main id="main">
    <section aria-labelledby="welcome-title"><h1 id="welcome-title">{settings?.tagline || "Architecture and interiors for the way you work and live."}</h1><p>Commercial architecture and luxury interiors across Greater Noida and Delhi NCR.</p><p><Link href="/work">Explore our work</Link> · <Link href="/contact">Discuss a project</Link></p></section>
    {settings?.stats?.length ? <section aria-labelledby="experience-title"><h2 id="experience-title">Experience in numbers</h2><dl>{settings.stats.map((stat, index) => <div key={`${stat.label}-${index}`}><dt>{stat.label}</dt><dd>{number.format(stat.value)} {stat.unit}</dd></div>)}</dl></section> : null}
    <section aria-labelledby="featured-title"><h2 id="featured-title">Selected projects</h2>{projects.length ? <ul>{projects.map((project, index) => <li key={project._id}><article><h3><Link href={`/work/project/${project.slug}`}>{project.title}</Link></h3>{project.cover && <Link href={`/work/project/${project.slug}`}><ContentImage image={project.cover} preload={index === 0} sizes="(max-width: 768px) 100vw, 50vw" /></Link>}<p>{project.summary}</p><p>{project.city} · {project.year}</p></article></li>)}</ul> : <p>Our project portfolio will be added soon.</p>}<p><Link href="/work">View all projects</Link></p></section>
    <section aria-labelledby="services-title"><h2 id="services-title">Services</h2>{services.length ? <ul>{services.map(service => <li key={service._id}><article><h3>{service.title}</h3><p>{service.summary}</p></article></li>)}</ul> : <p>Our service information will be added soon.</p>}<Link href="/services">All services</Link></section>
    <section aria-labelledby="testimonials-title"><h2 id="testimonials-title">Client testimonials</h2>{testimonials.length ? <ul>{testimonials.map(testimonial => <li key={testimonial._id}><figure><blockquote><p>{testimonial.quote}</p></blockquote><figcaption>{testimonial.name}{testimonial.role ? `, ${testimonial.role}` : ""}{testimonial.company ? `, ${testimonial.company}` : ""}</figcaption></figure></li>)}</ul> : <p>Client stories will be shared here.</p>}</section>
    <section aria-labelledby="contact-title"><h2 id="contact-title">Tell us about your project</h2><Suspense fallback={<p>Loading enquiry form…</p>}><EnquiryForm /></Suspense></section>
    <section aria-labelledby="newsletter-title"><h2 id="newsletter-title">Occasional project and design updates</h2><NewsletterForm /></section>
    <section aria-labelledby="about-title"><h2 id="about-title">Where we work</h2><p>{settings?.areasServed?.join(", ") || "Greater Noida and Delhi NCR"}</p></section>
  </main>;
}
