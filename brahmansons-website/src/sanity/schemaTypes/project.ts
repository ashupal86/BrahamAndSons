import { defineField, defineType } from "sanity";

export const project = defineType({ name: "project", title: "Project", type: "document", orderings: [{ title: "Display order, then newest", name: "orderYear", by: [{ field: "order", direction: "asc" }, { field: "year", direction: "desc" }] }], fields: [
  defineField({ name: "title", title: "Project name", type: "string", validation: r => r.required() }),
  defineField({ name: "slug", title: "Web address", type: "slug", options: { source: "title", maxLength: 96 }, validation: r => r.required() }),
  defineField({ name: "typology", title: "Project type", type: "string", options: { list: [{ title: "Home", value: "home" }, { title: "Office", value: "office" }, { title: "Hospitality", value: "hospitality" }, { title: "Retail", value: "retail" }, { title: "Commercial building", value: "commercial-building" }] }, validation: r => r.required() }),
  defineField({ name: "city", title: "City", type: "string", validation: r => r.required() }), defineField({ name: "brief", title: "One-line brief", type: "string", description: "For example: A 3BHK apartment interior." }), defineField({ name: "areaSqft", title: "Area (sq ft)", type: "number" }), defineField({ name: "year", title: "Year completed", type: "number" }),
  defineField({ name: "scope", title: "Our scope", type: "string", options: { list: [{ title: "Design", value: "design" }, { title: "Design and build", value: "design-build" }, { title: "Consultancy", value: "consultancy" }] } }),
  defineField({ name: "client", title: "Client (optional)", type: "string" }), defineField({ name: "summary", title: "Short summary", type: "text", validation: r => r.required().max(200) }),
  defineField({ name: "body", title: "Project story", type: "array", of: [{ type: "block" }] }),
  defineField({ name: "brochure", title: "Brochure (PDF)", type: "file", options: { accept: "application/pdf" } }),
  defineField({ name: "cover", title: "Cover photo", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this photo", type: "string", validation: r => r.required() })], validation: r => r.required() }),
  defineField({ name: "gallery", title: "More photos", type: "array", of: [{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this photo", type: "string", validation: r => r.required() }), defineField({ name: "caption", title: "Caption (optional)", type: "string" })] }] }),
  defineField({ name: "featured", title: "Show on homepage", type: "boolean", initialValue: false }), defineField({ name: "order", title: "Display order", type: "number" }),
  defineField({ name: "seo", title: "Search appearance (optional)", type: "object", fields: [defineField({ name: "title", title: "Page title", type: "string" }), defineField({ name: "description", title: "Description", type: "text" })] }),
], preview: { select: { title: "title", city: "city", year: "year", media: "cover" }, prepare: ({ title, city, year, media }) => ({ title, subtitle: [city, year].filter(Boolean).join(" · "), media }) } });
