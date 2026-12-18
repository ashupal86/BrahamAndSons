import type { Scope, Typology } from "@/lib/sanity/types";

export const typologyLabels: Record<Typology, string> = {
  home: "Homes",
  office: "Offices",
  hospitality: "Cafés & restaurants",
  retail: "Retail",
  "commercial-building": "Commercial buildings",
};

export const scopeLabels: Record<Scope, string> = {
  design: "Design",
  "design-build": "Design & build",
  consultancy: "Consultancy",
};

const inr = new Intl.NumberFormat("en-IN");
export const formatNumber = (value: number) => inr.format(value);
