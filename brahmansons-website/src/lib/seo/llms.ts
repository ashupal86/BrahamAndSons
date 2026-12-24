import { projectPlace, typologyLabels } from "@/lib/content/labels";
import type { Project, Service, SiteSettings } from "@/lib/sanity/types";

/** Plain-text site guide for AI assistants and agents (llmstxt.org format). */
export function buildLlmsTxt(origin: string, settings: SiteSettings, services: Service[], projects: Project[]) {
  const url = (path: string) => new URL(path, origin).toString();
  const a = settings.address;
  const lines = [
    `# ${settings.name}`,
    "",
    `> ${settings.intro || settings.tagline || "Commercial architecture and luxury interiors in Delhi NCR."}`,
    "",
    `Design-and-build interior firm based in ${[a.locality, a.city].filter(Boolean).join(", ")}, working across ${(settings.areasServed ?? ["Delhi NCR"]).join(", ")}.`,
    `Phone: ${[settings.phone, settings.phoneAlt].filter(Boolean).join(", ")}. Email: ${settings.email}. WhatsApp: ${settings.whatsapp}.`,
    "",
    "## Pages",
    `- [Work](${url("/work")}): all projects, filterable by type`,
    `- [Services](${url("/services")}): what the firm designs and builds`,
    `- [Studio](${url("/studio-profile")}): about the firm and how it works`,
    `- [Contact](${url("/contact")}): enquiry form, phone, WhatsApp and address`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${url(`/services#${s.slug}`)}): ${s.summary}`),
    "",
    "## Projects",
    ...projects.map((p) => {
      const place = projectPlace(p);
      const meta = [typologyLabels[p.typology], place ? place.value : null].filter(Boolean).join(", ");
      return `- [${p.title}](${url(`/work/project/${p.slug}`)}): ${meta}${p.summary ? `. ${p.summary}` : ""}`;
    }),
    "",
  ];
  return lines.join("\n");
}
