import { SectionHeading } from "@/components/site/section-heading";
import { Section } from "./section";
import type { Testimonial } from "@/lib/sanity/types";

export function Testimonials({ title, testimonials, tone = "light" }: { title: string; testimonials: Testimonial[]; tone?: "light" | "dark" }) {
  return <Section tone={tone} labelledBy="voices-title"><SectionHeading id="voices-title" title={title}/><div className="mt-7 grid gap-6 md:grid-cols-3">{testimonials.slice(0, 3).map((item) => <figure key={item._id} className="border-t border-shadow pt-4"><blockquote className="font-display text-xl leading-relaxed">“{item.quote}”</blockquote><figcaption className="mt-4 text-[15px] text-shadow">— {item.name}{item.company && `, ${item.company}`}</figcaption></figure>)}</div></Section>;
}
