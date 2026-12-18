import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  phone: z.string().trim().regex(/^(?:\+91[ -]?)?[6-9]\d{9}$/, "Enter a valid Indian mobile number"),
  email: z.union([z.literal(""), z.email().max(254)]).optional(),
  projectType: z.enum(["home", "office", "hospitality", "retail", "commercial-building", "site-visit", "other"]),
  city: z.string().trim().min(1).max(100),
  budget: z.enum(["under-25-lakh", "25-50-lakh", "50-lakh-1-crore", "1-5-crore", "above-5-crore"]),
  message: z.string().max(2000).optional().default(""),
  newsletterOptIn: z.boolean().default(false),
});
