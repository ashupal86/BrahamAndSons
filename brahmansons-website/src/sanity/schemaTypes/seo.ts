import { defineField, defineType } from "sanity";

export const seo = defineType({ name: "seo", title: "Search appearance", type: "object", fields: [
  defineField({ name: "title", title: "Page title", type: "string", validation: (r) => r.max(60).warning("Google shows about 60 characters") }),
  defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (r) => r.min(70).max(160).warning("Aim for 70–160 characters") }),
  defineField({ name: "ogImage", title: "Social sharing image", description: "Image shown when the page is shared", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this image", type: "string", validation: (r) => r.required() })] }),
  defineField({ name: "noIndex", title: "Hide this page from Google", type: "boolean", initialValue: false }),
  defineField({ name: "focusKeyword", title: "Focus keyword", description: "Main search phrase (for the team; not shown on the site)", type: "string" }),
] });
