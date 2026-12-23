import { StepBrief, StepBuild, StepConcept, StepDrawings, StepHandover } from "@/components/graphics/illustrations";
import type { Beat } from "@/lib/sanity/types";
import { Section } from "./section";
/** Drawn in step order; steps beyond the fifth reuse them. */
const illustrations = [StepBrief, StepConcept, StepDrawings, StepBuild, StepHandover];

export function ProcessSteps({ title, steps, tone = "light" }: { title: string; steps: Beat[]; tone?: "light" | "dark" }) {
  return <Section tone={tone} labelledBy="process-title"><h2 id="process-title" className="text-3xl md:text-4xl">{title}</h2><ol className="mt-7 grid md:grid-cols-5">{steps.map(({ title, text }, i) => { const Illustration = illustrations[i % illustrations.length]; return <li key={title} className="border-t border-obsidian/50 py-4 md:mr-4"><Illustration className="mb-3 h-14 w-14 text-teak"/><h3 className="text-xl">{i + 1}. {title}</h3><p className="mt-2 text-sm text-shadow">{text}</p></li>; })}</ol></Section>;
}
