import { TestimonialCarousel } from "./testimonial-carousel";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({ title, testimonials, tone = "light" }: { title: string; testimonials: Testimonial[]; tone?: "light" | "dark" }) {
  if (testimonials.length === 0) return null;
  const items = testimonials.map((item) => ({
    id: item._id,
    quote: item.quote,
    name: item.name,
    designation: [item.role, item.company].filter(Boolean).join(", ") || undefined,
    src: item.project?.cover?.url,
    caption: item.project?.title,
  }));
  return (
    <section aria-labelledby="voices-title" className={`tone-${tone} overflow-hidden py-16 md:py-24`}>
      <TestimonialCarousel titleId="voices-title" title={title} items={items} />
    </section>
  );
}
