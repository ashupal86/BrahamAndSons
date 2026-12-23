import { defineField, defineType } from "sanity";

const routes = ["home", "work", "work-office", "work-home", "work-hospitality", "work-retail", "work-commercial-building", "services", "studio-profile", "journal", "contact", "privacy"];
const label = (route: string) => route === "home" ? "Home page" : route.startsWith("work-") ? `Work — ${route.slice(5).split("-").map((word) => word[0]?.toUpperCase() + word.slice(1)).join(" ")}` : `${route[0]?.toUpperCase()}${route.slice(1)} page`;
export const pageSettings = defineType({ name: "pageSettings", title: "Page settings", type: "document", fields: [
  defineField({ name: "route", title: "Route", type: "string", options: { list: routes.map((value) => ({ title: label(value), value })) }, validation: (r) => r.required().custom(async (value, context) => {
    if (!value) return true;
    const duplicate = await context.getClient({ apiVersion: "2026-12-01" }).fetch<boolean>(`count(*[_type == "pageSettings" && route == $route && _id != $id]) > 0`, { route: value, id: context.document?._id?.replace(/^drafts\./, "") });
    return duplicate ? "A page setting already exists for this route." : true;
  }) }),
  defineField({ name: "heading", title: "Page heading", type: "string" }),
  defineField({ name: "intro", title: "Introduction", type: "text", rows: 3 }),
  defineField({ name: "ctaTitle", title: "Closing call-to-action heading", type: "string" }),
  defineField({ name: "body", title: "Page text", description: "Long-form text, such as the privacy notice.", type: "array", of: [{ type: "block" }] }),
  defineField({ name: "seo", title: "Search appearance", type: "seo" }),
], preview: { select: { route: "route", title: "seo.title" }, prepare: ({ route, title }) => ({ title: route ? label(route) : "Page settings", subtitle: title }) } });
