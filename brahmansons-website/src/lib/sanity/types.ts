export type Typology = "home" | "office" | "hospitality" | "retail" | "commercial-building";
export type Project = {
  _id: string; _updatedAt?: string; title: string; slug: string; typology: Typology; city: string;
  areaSqft?: number; year: number; scope: "design" | "design-build" | "consultancy"; client?: string;
  summary: string; body?: unknown[]; cover?: SanityImage; gallery?: SanityImage[]; featured?: boolean; order?: number;
  seo?: { title?: string; description?: string };
};
export type SanityImage = { asset: { _ref: string; metadata?: { lqip?: string; dimensions?: { width: number; height: number } } }; alt: string; caption?: string };
export type SiteSettings = {
  name: string; tagline?: string; phone: string; whatsapp: string; email: string;
  address: { street: string; locality: string; city: string; region: string; postalCode: string; country: string };
  geo?: { lat: number; lng: number }; foundedYear?: number;
  stats?: { value: number; unit: string; label: string }[]; areasServed?: string[];
  socials?: { platform: string; url: string }[];
  defaultSeo?: { title?: string; description?: string; ogImage?: SanityImage };
};
export type Service = { _id: string; title: string; slug: string; summary: string; body?: unknown[]; order?: number };
export type Testimonial = { _id: string; quote: string; name: string; role?: string; company?: string };
export type Post = { _id: string; _updatedAt?: string; title: string; slug: string; excerpt: string; cover?: SanityImage; body?: unknown[]; publishedAt: string; seo?: { title?: string; description?: string } };
