import type { Project } from "@/lib/sanity/types";
import { formatNumber, projectPlace, scopeLabels, typologyLabels } from "@/lib/content/labels";
import { cn } from "@/lib/utils";

/** The project facts, set like the title block of a drawing sheet. Only rows with real values render. */
export function TitleBlock({ project, compact = false, className }: { project: Project; compact?: boolean; className?: string }) {
  const place = projectPlace(project);
  const placeRow: [string, string][] = place ? [[place.label, place.value]] : [];
  const rows: [string, string][] = [
    ...placeRow,
    ["Typology", typologyLabels[project.typology]],
    ...(project.scope ? [["Scope", scopeLabels[project.scope]] as [string, string]] : []),
    ...(project.areaSqft ? [["Area", `${formatNumber(project.areaSqft)} sq ft`] as [string, string]] : []),
    ...(project.year ? [["Year", String(project.year)] as [string, string]] : []),
  ];

  if (compact) {
    const compactRows: [string, string][] = [
      ...placeRow,
      ["Type / scale", `${typologyLabels[project.typology]}${project.areaSqft ? ` · ${formatNumber(project.areaSqft)} sq ft` : ""}`],
    ];
    return (
      <dl className={cn("grid grid-cols-1 border border-obsidian text-xs", className)}>
        {compactRows.map(([label, value]) => <div key={label} className="flex justify-between gap-3 border-b border-obsidian px-2 py-1 last:border-0"><dt className="text-shadow">{label}</dt><dd className="text-right">{value}</dd></div>)}
      </dl>
    );
  }

  return (
    <dl className={cn("grid grid-cols-[7rem_1fr] border border-obsidian text-[15px]", className)}>
      {rows.map(([label, value]) => (
        <div key={label} className="contents">
          <dt className="border-b border-obsidian/20 px-3 py-3 text-[13px] font-medium text-shadow">{label}</dt>
          <dd className="tabular border-b border-obsidian/20 px-3 py-3">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
