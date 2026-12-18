import { FileDown } from "lucide-react";

export function ProjectBrochure({ brochure }: { brochure?: { url: string; size?: number } }) {
  if (!brochure?.url) return null;
  const size = brochure.size ? ` · ${(brochure.size / 1_000_000).toFixed(1)} MB` : "";
  return <a href={brochure.url} download className="flex min-h-16 items-center gap-3 border-y border-obsidian/20 py-4 text-sm"><FileDown aria-hidden size={20} className="shrink-0 text-teak" /><span className="flex-1">Download the project brochure (PDF)<span className="text-shadow">{size}</span></span></a>;
}
