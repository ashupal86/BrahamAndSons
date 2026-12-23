import type { Project, Scope, Typology } from "@/lib/sanity/types";

export const typologyLabels: Record<Typology, string> = {
  home: "Residential",
  office: "Offices",
  hospitality: "Cafés & restaurants",
  retail: "Institutional",
  "commercial-building": "Commercial buildings",
};

export const scopeLabels: Record<Scope, string> = {
  design: "Design",
  "design-build": "Design & build",
  consultancy: "Consultancy",
};

/** What fills the "location" slot: the city when known, "3D design concept" for renders, otherwise the brief. */
export function projectPlace(project: Pick<Project, "city" | "country" | "concept" | "brief">): { label: string; value: string } | null {
  if (project.concept) return { label: "Status", value: "3D design concept" };
  if (project.city) return { label: "Location", value: [project.city, project.country].filter(Boolean).join(", ") };
  if (project.brief) return { label: "Brief", value: project.brief };
  return null;
}

/** Whether the project has a real site that can be found on a map. */
export const hasSiteLocation = (project: Pick<Project, "city" | "concept">) => Boolean(project.city && !project.concept);

const inr = new Intl.NumberFormat("en-IN");
export const formatNumber = (value: number, compact = false) => {
  if (compact && value >= 100_000) return `${(value / 100_000).toFixed(2).replace(/\.00$/, "")} lakh`;
  return inr.format(value);
};
