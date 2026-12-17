import { connection } from "next/server";
import { getSiteSettings } from "@/lib/sanity/fetch";
import { createEnquiryStartToken } from "@/lib/enquiry/start-token";
import { EnquiryFormClient } from "./enquiry-form-client";
import { fallbackContact } from "@/lib/fallback-contact";
export async function EnquiryForm() {
  await connection();
  const settings = await getSiteSettings();
  const startedAt = await createEnquiryStartToken();
  return <EnquiryFormClient startedAt={startedAt} whatsapp={settings?.whatsapp || fallbackContact.whatsapp} />;
}
