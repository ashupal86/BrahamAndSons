import { SectionHeading } from "@/components/site/section-heading";
import { InfiniteMovingCards } from "@/components/ui/infinite-moving-cards";
import { Section } from "./section";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({ title, testimonials, tone = "light" }: { title: string; testimonials: Testimonial[]; tone?: "light" | "dark" }) {
  if (testimonials.length === 0) return null;
  const items = testimonials.map((item) => ({ quote: item.quote, name: item.name, title: item.company }));
  return (
    <Section tone={tone} labelledBy="voices-title">
      <SectionHeading id="voices-title" title={title} />
      <InfiniteMovingCards items={items} speed="slow" className="mt-7" />
    </Section>
  );
}
