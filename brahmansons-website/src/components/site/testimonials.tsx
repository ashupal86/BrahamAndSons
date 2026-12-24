import { SectionHeading } from "@/components/site/section-heading";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { Section } from "./section";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({ title, testimonials, tone = "light" }: { title: string; testimonials: Testimonial[]; tone?: "light" | "dark" }) {
  if (testimonials.length === 0) return null;
  const items = testimonials.map((item) => ({
    quote: item.quote,
    name: item.name,
    designation: [item.role, item.company].filter(Boolean).join(", ") || undefined,
    src: item.project?.cover?.url,
    caption: item.project?.title,
  }));
  return (
    <Section tone={tone} labelledBy="voices-title">
      <SectionHeading id="voices-title" title={title} />
      <div className="mt-10"><AnimatedTestimonials testimonials={items} autoplay /></div>
    </Section>
  );
}
