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

export type Seo = { title?: string; description?: string; ogImage?: Picture; noIndex?: boolean; focusKeyword?: string };
export type PageRoute = "home" | "work" | "services" | "studio-profile" | "journal" | "contact" | "privacy" | "work-office" | "work-home" | "work-hospitality" | "work-retail" | "work-commercial-building";
/** `ctaTitle` heads the closing call-to-action band; `body` is long-form copy (the privacy notice). */
export type PageSettings = { _id?: string; route: PageRoute; heading?: string; intro?: string; ctaTitle?: string; body?: unknown[]; seo?: Seo };

export type Project = {
  _id: string;
  _updatedAt?: string;
  title: string;
  slug: string;
  typology: Typology;
  /** Omitted when the site location is not known. */
  city?: string;
  /** A 3D design concept, not a built site: shown as such and never given a location. */
  concept?: boolean;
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
  seo?: Seo;
};

export type SiteSettings = {
  name: string;
  tagline?: string;
  intro?: string;
  phone: string;
  phoneAlt?: string;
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
  defaultSeo?: Seo;
  titleTemplate?: string;
  googleSiteVerification?: string;
  /** Hero h1, one line per entry; joined it is also the splash tagline and scroll-story heading. */
  heroHeadline: string[];
  heroLead: string;
  /** Rotating words after `heroLead` ("Interiors for offices…"). */
  heroWords: string[];
  /** Slug of the project that opens the hero reel; first project when unset. */
  /** Slugs of the projects picked for the home "Our work" carousel, in order (max 5). */
  homeProjectSlugs?: string[];
  ctaLabel: string;
  ctaLabelShort: string;
  whatsappMessage: string;
  /** Region named in "site visits across …" copy, such as "Delhi NCR". */
  serviceRegion: string;
  story: Beat[];
  process: Beat[];
  values: Beat[];
  sectionTitles: SectionTitles;
};
export type Beat = { title: string; text: string };
export type SectionTitles = { work: string; services: string; process: string; studioProcess: string; values: string; testimonials: string; clients: string; enquiry: string; areas: string; projectCta: string };

export type Service = { _id: string; title: string; slug: string; summary: string; body?: unknown[]; items?: string[]; order?: number; seo?: Seo; /** Enquiry project type preselected by "Discuss this service". */ enquiryType?: string };
export type Testimonial = { _id: string; quote: string; name: string; role?: string; company?: string; project?: { title: string; slug: string; cover?: Picture } | null };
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
  seo?: Seo;
};
