import { revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { parseBody } from "next-sanity/webhook";
import { tagsForDocument, type RevalidationDocument } from "@/lib/sanity/revalidation";

export async function POST(request: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return Response.json({ message: "Webhook secret is not configured" }, { status: 500 });
  const { body, isValidSignature } = await parseBody<RevalidationDocument>(request, secret);
  if (!isValidSignature) return Response.json({ message: "Invalid signature" }, { status: 401 });
  if (!body || typeof body !== "object") return Response.json({ message: "Invalid payload" }, { status: 400 });
  const tags = tagsForDocument(body);
  for (const tag of tags) revalidateTag(tag, "max");
  return Response.json({ revalidated: tags.length > 0, tags });
}
