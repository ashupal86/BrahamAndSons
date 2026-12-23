import { defineField, defineType } from "sanity";

const beats = (name: string, title: string, description: string) => defineField({ name, title, description, type: "array", validation: (r) => r.required(), of: [{ type: "object", fields: [defineField({ name: "title", title: "Title", type: "string", validation: (r) => r.required() }), defineField({ name: "text", title: "Text", type: "text", rows: 2, validation: (r) => r.required() })] }] });
const sectionTitles = ["work", "services", "process", "studioProcess", "values", "testimonials", "clients", "enquiry", "areas", "projectCta"];
const sectionLabels: Record<string, string> = { work: "Home: work", services: "Home: services", process: "How a project runs", studioProcess: "Studio page: process", values: "Values", testimonials: "Testimonials", clients: "Client logos", enquiry: "Enquiry form", areas: "Studio page: areas served", projectCta: "Project page: closing call to action" };
export const siteSettings = defineType({ name: "siteSettings", title: "Site settings", type: "document", groups: [{ name: "copy", title: "Website copy" }], fields: [
  defineField({ name: "name", title: "Business name", type: "string", validation: r => r.required() }),
  defineField({ name: "tagline", title: "Tagline", type: "string" }),
  defineField({ name: "intro", title: "About the studio (short)", type: "text", rows: 3 }),
  defineField({ name: "founder", title: "Founder", type: "object", fields: [defineField({ name: "name", title: "Name", type: "string" }), defineField({ name: "role", title: "Role", type: "string" }), defineField({ name: "bio", title: "Short bio", type: "text" }), defineField({ name: "photo", title: "Photo", ...{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this image", type: "string", validation: r => r.required() })] } })] }),
  defineField({ name: "clients", title: "Client logos", description: "Only add clients who have agreed to be named.", type: "array", of: [{ type: "object", fields: [defineField({ name: "name", title: "Client name", type: "string", validation: r => r.required() }), defineField({ name: "logo", title: "Logo", ...{ type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this image", type: "string", validation: r => r.required() })] } })] }] }),
  defineField({ name: "phone", title: "Phone", type: "string", validation: r => r.required() }),
  defineField({ name: "phoneAlt", title: "Second phone (optional)", type: "string" }),
  defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", description: "Include the country code, for example +919876543210.", validation: r => r.required() }),
  defineField({ name: "email", title: "Email", type: "string", validation: r => r.required().email() }),
  defineField({ name: "address", title: "Business address", type: "object", fields: ["street", "locality", "region", "postalCode"].map(name => defineField({ name, title: name, type: "string" })).concat(defineField({ name: "city", title: "city", type: "string", validation: r => r.required() })).concat(defineField({ name: "country", title: "Country code", type: "string", initialValue: "IN", validation: r => r.required() })), validation: r => r.required() }),
  defineField({ name: "geo", title: "Map coordinates (optional)", type: "object", fields: [defineField({ name: "lat", title: "Latitude", type: "number" }), defineField({ name: "lng", title: "Longitude", type: "number" })] }),
  defineField({ name: "foundedYear", title: "Year established", type: "number" }),
  defineField({ name: "stats", title: "Business statistics", type: "array", validation: r => r.required(), of: [{ type: "object", fields: [defineField({ name: "value", title: "Number", type: "number", validation: r => r.required() }), defineField({ name: "unit", title: "Unit", type: "string", validation: r => r.required() }), defineField({ name: "label", title: "Label", type: "string", validation: r => r.required() })] }] }),
  defineField({ name: "areasServed", title: "Areas served", type: "array", validation: r => r.required(), of: [{ type: "string" }] }),
  defineField({ name: "socials", title: "Social links (optional)", type: "array", of: [{ type: "object", fields: [defineField({ name: "platform", title: "Platform", type: "string", validation: r => r.required() }), defineField({ name: "url", title: "URL", type: "url", validation: r => r.required() })] }] }),
  defineField({ name: "titleTemplate", title: "Page title template", description: "Use %s where the page title appears", type: "string", validation: r => r.required() }),
  defineField({ name: "googleSiteVerification", title: "Google Search Console verification", type: "string" }),
  defineField({ name: "defaultSeo", title: "Default search appearance", type: "seo", validation: r => r.required() }),
  defineField({ name: "heroHeadline", title: "Hero headline", description: "One line per entry. Also used for the splash and story heading.", type: "array", of: [{ type: "string" }], group: "copy", validation: (r) => r.required().min(1) }),
  defineField({ name: "heroLead", title: "Hero lead-in", description: "Text before the rotating words, e.g. \"Interiors for\"", type: "string", group: "copy", validation: (r) => r.required() }),
  defineField({ name: "heroWords", title: "Hero rotating words", description: "Shown after \"Interiors for\". Keep this order: offices, cafés & restaurants, homes, institutions. Each word lights up the matching room on the hero floor plan.", type: "array", of: [{ type: "string" }], group: "copy", validation: (r) => r.required().min(1) }),
  defineField({ name: "homeProjects", title: "Home page: Our work", description: "Pick up to 5 projects for the home page carousel and drag to set their order. Leave empty to show the first 5 built projects.", type: "array", of: [{ type: "reference", to: [{ type: "project" }] }], group: "copy", validation: (r) => r.max(5).unique() }),
  defineField({ name: "ctaLabel", title: "Main button label", type: "string", group: "copy", validation: (r) => r.required() }),
  defineField({ name: "ctaLabelShort", title: "Main button label (mobile header)", type: "string", group: "copy", validation: (r) => r.required() }),
  defineField({ name: "whatsappMessage", title: "WhatsApp opening message", type: "string", group: "copy", validation: (r) => r.required() }),
  defineField({ name: "serviceRegion", title: "Service region", description: "Used in \"site visits across …\"", type: "string", group: "copy", validation: (r) => r.required() }),
  { ...beats("story", "Home scroll story", "Three beats shown beside featured projects."), group: "copy" },
  { ...beats("process", "Project process steps", "Shown on the home, services and studio pages."), group: "copy" },
  { ...beats("values", "Values", "Shown on the home and studio pages."), group: "copy" },
  defineField({ name: "sectionTitles", title: "Section headings", type: "object", group: "copy", validation: (r) => r.required(), fields: sectionTitles.map((name) => defineField({ name, title: sectionLabels[name], type: "string", validation: (r) => r.required() })) }),
], preview: { prepare: () => ({ title: "Site settings" }) } });
