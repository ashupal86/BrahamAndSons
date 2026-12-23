"use client";

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./src/sanity/schemaTypes";

const singletonTypes = new Set(["siteSettings"]);
const singletonActions = new Set(["publish", "discardChanges", "restore"]);

export default defineConfig({
  name: "braham-sons", title: "Braham & Sons",
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder",
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  plugins: [structureTool({ structure: S => S.list().title("Content").items([
    S.listItem().title("Site settings").id("siteSettings").child(S.document().schemaType("siteSettings").documentId("siteSettings")),
    S.divider(),
    S.listItem().title("Pages").child(S.documentTypeList("pageSettings").title("Pages").defaultOrdering([{ field: "route", direction: "asc" }])),
    S.divider(),
    ...schemaTypes.filter(type => type.name !== "siteSettings").map(type => S.documentTypeListItem(type.name).title(type.title ?? type.name)),
  ]) }), visionTool()],
  schema: {
    types: schemaTypes,
    // Site settings is a singleton: no "create new" template for it.
    templates: templates => templates.filter(({ schemaType }) => !singletonTypes.has(schemaType)),
  },
  document: {
    // Singletons can be edited and published, but not duplicated or deleted.
    actions: (actions, { schemaType }) =>
      singletonTypes.has(schemaType)
        ? actions.filter(({ action }) => action && singletonActions.has(action))
        : actions,
  },
});
