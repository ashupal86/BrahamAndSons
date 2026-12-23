import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(?:\+91[ -]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  email: z.union([z.literal(""), z.email().max(254)]).optional(),
  projectType: z.enum(["home", "office", "coworking", "hospitality", "retail", "site-visit", "other"]),
  city: z.string().trim().min(1).max(100),
  sourcePath: z.string().max(500).optional().default(""),
  projectSlug: z.string().max(200).optional().default(""),
});
