/**
 * Content types shared by both content sources (Sanity and the local seed in src/content/seed.json).
 * Images are normalised to `Picture` so components never care where an image is hosted.
 */
export type Typology = "home" | "office" | "hospitality" | "retail" | "commercial-building";
export type Scope = "design" | "design-build" | "consultancy";

export type Picture = {
  url: string;
  alt: string;
  width: number;
  height: number;
  lqip?: string;
  caption?: string;
};

export type Project = {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  typology: Typology;
  city: string;
  country?: string;
  address?: string;
  brochure?: { url: string; size?: number };
  /** One line such as "A 3BHK apartment interior". */
  brief?: string;
  areaSqft?: number;
  year?: number;
  scope?: Scope;
  client?: string;
  summary: string;
  body?: unknown[];
  cover?: Picture;
  gallery?: Picture[];
  featured?: boolean;
  order?: number;
  seo?: { title?: string; description?: string };
};

export type SiteSettings = {
  name: string;
  tagline?: string;
  intro?: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: { street?: string; locality?: string; city: string; region?: string; postalCode?: string; country: string };
  geo?: { lat: number; lng: number };
  foundedYear?: number;
  stats?: { value: number; unit: string; label: string }[];
  areasServed?: string[];
  founder?: { name: string; role: string; bio: string; photo?: Picture };
  clients?: { name: string; logo?: Picture }[];
  socials?: { platform: string; url: string }[];
  defaultSeo?: { title?: string; description?: string; ogImage?: Picture };
};

export type Service = { _id: string; title: string; slug: string; summary: string; body?: unknown[]; items?: string[]; order?: number };
export type Testimonial = { _id: string; quote: string; name: string; role?: string; company?: string };
export type Post = {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  excerpt: string;
  readingTime?: string;
  cover?: Picture;
  body?: unknown[];
  publishedAt: string;
  seo?: { title?: string; description?: string };
};
