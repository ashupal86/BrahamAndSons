import { getProjectsByTypology, getServices, getSiteSettings } from "@/lib/sanity/fetch";
import { buildLlmsTxt } from "@/lib/seo/llms";

const origin = process.env.NEXT_PUBLIC_SITE_URL || "https://brahamandsons.com";

export async function GET() {
  const [settings, services, projects] = await Promise.all([getSiteSettings(), getServices(), getProjectsByTypology()]);
  const visible = projects.filter((project) => !project.seo?.noIndex);
  return new Response(buildLlmsTxt(origin, settings, services, visible), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
