import type { Scope, Typology } from "@/lib/sanity/types";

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

const inr = new Intl.NumberFormat("en-IN");
export const formatNumber = (value: number, compact = false) => {
  if (compact && value >= 100_000) return `${(value / 100_000).toFixed(2).replace(/\.00$/, "")} lakh`;
  return inr.format(value);
};
