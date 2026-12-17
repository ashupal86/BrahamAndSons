import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { isSanityConfigured } from "@/lib/sanity/env";

export default function StudioPage() {
  if (!isSanityConfigured) return <main><h1>Sanity is not configured</h1><p>Set the Sanity project ID, dataset, and API version to open the content studio.</p></main>;
  return <NextStudio config={config} />;
}
