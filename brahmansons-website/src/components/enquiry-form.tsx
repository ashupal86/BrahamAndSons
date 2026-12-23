import { connection } from "next/server";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { createEnquiryStartToken } from "@/lib/enquiry/start-token";
import { EnquiryFormClient } from "./enquiry-form-client";
export async function EnquiryForm({ projectType, projectSlug, projectTitle, sourcePath = "" }: { projectType?: string; projectSlug?: string; projectTitle?: string; sourcePath?: string }) {
  await connection();
  const settings = await getSiteSettings();
  const startedAt = await createEnquiryStartToken();
  return <EnquiryFormClient startedAt={startedAt} whatsapp={settings.whatsapp} phone={settings.phone} projectType={projectType} projectSlug={projectSlug} projectTitle={projectTitle} sourcePath={sourcePath} />;
}
