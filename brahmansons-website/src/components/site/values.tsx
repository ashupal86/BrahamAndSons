import { ValueCraft, ValueDedication, ValueInnovation } from "@/components/graphics/illustrations";
import { SectionHeading } from "./section-heading";
import type { Beat } from "@/lib/sanity/types";
import { Section } from "./section";

const illustrations = [ValueInnovation, ValueDedication, ValueCraft];
export function Values({ title, values, tone = "dark" }: { title: string; values: Beat[]; tone?: "light" | "dark" }) {
  return <Section tone={tone} labelledBy="values-title"><SectionHeading id="values-title" title={title}/><ul className="grid gap-8 md:grid-cols-3">{values.map(({ title, text }, i) => { const Illustration = illustrations[i % illustrations.length]; return <li key={title}><Illustration className="mb-4 h-24 w-24 text-teak"/><h3 className="text-2xl">{title}</h3><p className="mt-3 leading-relaxed text-shadow">{text}</p></li>; })}</ul></Section>;
}
