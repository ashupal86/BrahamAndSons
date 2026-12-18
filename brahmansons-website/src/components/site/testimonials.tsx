import { SectionHeading } from "@/components/site/section-heading";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  return <section className="container-page border-b border-border py-12 md:py-16" aria-labelledby="voices-title"><SectionHeading id="voices-title" title="Client perspectives"/><div className="mt-7 grid gap-6 md:grid-cols-3">{testimonials.slice(0, 3).map((item) => <figure key={item._id} className="border-t border-shadow pt-4"><blockquote className="font-display text-xl leading-relaxed">“{item.quote}”</blockquote><figcaption className="mt-4 text-[15px] text-shadow">— {item.name}{item.company && `, ${item.company}`}</figcaption></figure>)}</div></section>;
}
