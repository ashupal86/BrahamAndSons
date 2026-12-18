const steps = [["Brief", "Understand the space, goals and timeline."], ["Concept", "Set the layout, materials and project scope."], ["Drawings", "Coordinate detailed working drawings."], ["Build", "Deliver civil, MEP and joinery under one team."], ["Handover", "Complete checks and hand over a ready space."]];

export function ProcessSteps({ title = "How a project runs" }: { title?: string } = {}) {
  return <section className="container-page border-b border-obsidian/20 py-12 md:py-16" aria-labelledby="process-title"><h2 id="process-title" className="text-3xl md:text-4xl">{title}</h2><ol className="mt-7 grid md:grid-cols-5">{steps.map(([title, text], i) => <li key={title} className="border-t border-obsidian/50 py-4 md:mr-4"><h3 className="text-xl">{i + 1}. {title}</h3><p className="mt-2 text-sm text-shadow">{text}</p></li>)}</ol></section>;
}
