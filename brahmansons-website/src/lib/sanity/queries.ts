import { defineQuery } from "next-sanity";

/** Projects a Sanity image field into the shared `Picture` shape. */
const picture = `{
  "url": asset->url,
  alt,
  caption,
  "width": asset->metadata.dimensions.width,
  "height": asset->metadata.dimensions.height,
  "lqip": asset->metadata.lqip
}`;
const body = `body[]{..., _type == "image" => ${picture}}`;
const seo = `seo{..., ogImage${picture}}`;

export const siteSettingsQuery = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{..., founder{..., photo${picture}}, clients[]{..., logo${picture}}, "homeProjectSlugs": homeProjects[]->slug.current, defaultSeo{..., ogImage${picture}}}`,
);
export const pageSettingsQuery = defineQuery(`*[_type == "pageSettings" && route == $route][0]{..., ${seo}}`);
export const allPageSettingsQuery = defineQuery(`*[_type == "pageSettings"]{..., ${seo}}`);
export const featuredProjectsQuery = defineQuery(`*[_type == "project" && featured == true] | order(order asc, year desc){..., ${seo}, "slug": slug.current, "brochure": brochure.asset->{url, size}, cover${picture}, gallery[]${picture}}`);
export const projectsByTypologyQuery = defineQuery(
  `*[_type == "project" && (!defined($typology) || typology == $typology)] | order(order asc, year desc){..., ${seo}, "slug": slug.current, "brochure": brochure.asset->{url, size}, cover${picture}, gallery[]${picture}}`,
);
export const projectBySlugQuery = defineQuery(`*[_type == "project" && slug.current == $slug][0]{..., ${seo}, "slug": slug.current, "brochure": brochure.asset->{url, size}, cover${picture}, gallery[]${picture}}`);
export const allProjectSlugsQuery = defineQuery(`*[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt, ${seo}}`);
export const servicesQuery = defineQuery(`*[_type == "service"] | order(order asc){..., ${seo}, "slug": slug.current}`);
export const testimonialsQuery = defineQuery(`*[_type == "testimonial" && permissionConfirmed == true]{_id, quote, name, role, company, "project": project->{title, "slug": slug.current, cover${picture}}}`);
export const postsQuery = defineQuery(`*[_type == "post"] | order(publishedAt desc){..., ${seo}, "slug": slug.current, cover${picture}}`);
export const postBySlugQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0]{..., ${seo}, "slug": slug.current, cover${picture}, ${body}}`);
export const allPostSlugsQuery = defineQuery(`*[_type == "post" && defined(slug.current)]{"slug": slug.current, _updatedAt, ${seo}}`);
