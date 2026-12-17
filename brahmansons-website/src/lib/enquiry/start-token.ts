import "server-only";
import { signStartedAt } from "@/lib/security/signed-time";

export async function createEnquiryStartToken() {
  return signStartedAt(Date.now());
}
