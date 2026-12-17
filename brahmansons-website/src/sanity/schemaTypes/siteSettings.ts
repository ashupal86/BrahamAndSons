import { defineField, defineType } from "sanity";

export const siteSettings = defineType({ name: "siteSettings", title: "Site settings", type: "document", fields: [
  defineField({ name: "name", title: "Business name", type: "string", validation: r => r.required() }),
  defineField({ name: "tagline", title: "Tagline", type: "string" }),
  defineField({ name: "phone", title: "Phone", type: "string", validation: r => r.required() }),
  defineField({ name: "whatsapp", title: "WhatsApp number", type: "string", description: "Include the country code, for example +919876543210.", validation: r => r.required() }),
  defineField({ name: "email", title: "Email", type: "string", validation: r => r.required().email() }),
  defineField({ name: "address", title: "Business address", type: "object", fields: ["street", "locality", "city", "region", "postalCode"].map(name => defineField({ name, title: name, type: "string", validation: r => r.required() })).concat(defineField({ name: "country", title: "Country code", type: "string", initialValue: "IN", validation: r => r.required() })), validation: r => r.required() }),
  defineField({ name: "geo", title: "Map coordinates (optional)", type: "object", fields: [defineField({ name: "lat", title: "Latitude", type: "number" }), defineField({ name: "lng", title: "Longitude", type: "number" })] }),
  defineField({ name: "foundedYear", title: "Year established", type: "number" }),
  defineField({ name: "stats", title: "Business statistics", type: "array", validation: r => r.required(), of: [{ type: "object", fields: [defineField({ name: "value", title: "Number", type: "number", validation: r => r.required() }), defineField({ name: "unit", title: "Unit", type: "string", validation: r => r.required() }), defineField({ name: "label", title: "Label", type: "string", validation: r => r.required() })] }] }),
  defineField({ name: "areasServed", title: "Areas served", type: "array", validation: r => r.required(), of: [{ type: "string" }] }),
  defineField({ name: "socials", title: "Social links (optional)", type: "array", of: [{ type: "object", fields: [defineField({ name: "platform", title: "Platform", type: "string", validation: r => r.required() }), defineField({ name: "url", title: "URL", type: "url", validation: r => r.required() })] }] }),
  defineField({ name: "defaultSeo", title: "Default search appearance", type: "object", validation: r => r.required(), fields: [defineField({ name: "title", title: "Page title", type: "string", validation: r => r.required() }), defineField({ name: "description", title: "Description", type: "text", validation: r => r.required() }), defineField({ name: "ogImage", title: "Social sharing image", type: "image", options: { hotspot: true }, fields: [defineField({ name: "alt", title: "Describe this image", type: "string", validation: r => r.required() })], validation: r => r.required() })] }),
], preview: { prepare: () => ({ title: "Site settings" }) } });
