import { StepBrief, StepBuild, StepConcept, StepDrawings, StepHandover } from "@/components/graphics/illustrations";
import { Section } from "./section";
const steps = [["Brief", "Understand the space, goals and timeline.", StepBrief], ["Concept", "Set the layout, materials and project scope.", StepConcept], ["Drawings", "Coordinate detailed working drawings.", StepDrawings], ["Build", "Deliver civil, MEP and joinery under one team.", StepBuild], ["Handover", "Complete checks and hand over a ready space.", StepHandover]] as const;

export function ProcessSteps({ title = "How a project runs", tone = "light" }: { title?: string; tone?: "light" | "dark" } = {}) {
  return <Section tone={tone} labelledBy="process-title"><h2 id="process-title" className="text-3xl md:text-4xl">{title}</h2><ol className="mt-7 grid md:grid-cols-5">{steps.map(([title, text, Illustration], i) => <li key={title} className="border-t border-obsidian/50 py-4 md:mr-4"><Illustration className="mb-3 h-14 w-14 text-teak"/><h3 className="text-xl">{i + 1}. {title}</h3><p className="mt-2 text-sm text-shadow">{text}</p></li>)}</ol></Section>;
}
