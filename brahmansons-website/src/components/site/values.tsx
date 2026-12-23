import { ValueCraft, ValueDedication, ValueInnovation } from "@/components/graphics/illustrations";
import { SectionHeading } from "./section-heading";
import { Section } from "./section";

const values = [
  { title: "Innovation", text: "We test layouts, light and materials in 3D before anything is built, so surprises happen on screen, not on site.", Illustration: ValueInnovation },
  { title: "Dedication", text: "One team owns your project from the first sketch to the last fixture, and stays reachable after handover.", Illustration: ValueDedication },
  { title: "Craft", text: "Our joinery and finishing crews work to the drawing, millimetre by millimetre.", Illustration: ValueCraft },
];
export function Values({ tone = "dark" }: { tone?: "light" | "dark" } = {}) {
  return <Section tone={tone} labelledBy="values-title"><SectionHeading id="values-title" title="What we stand for"/><ul className="grid gap-8 md:grid-cols-3">{values.map(({ title, text, Illustration }) => <li key={title}><Illustration className="mb-4 h-24 w-24 text-teak"/><h3 className="text-2xl">{title}</h3><p className="mt-3 leading-relaxed text-shadow">{text}</p></li>)}</ul></Section>;
}
