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
const project = `{..., "slug": slug.current, "brochure": brochure.asset->{url, size}, cover${picture}, gallery[]${picture}}`;
const body = `body[]{..., _type == "image" => ${picture}}`;

export const siteSettingsQuery = defineQuery(
  `*[_type == "siteSettings" && _id == "siteSettings"][0]{..., founder{..., photo${picture}}, clients[]{..., logo${picture}}, defaultSeo{..., ogImage${picture}}}`,
);
export const featuredProjectsQuery = defineQuery(`*[_type == "project" && featured == true] | order(order asc, year desc)${project}`);
export const projectsByTypologyQuery = defineQuery(
  `*[_type == "project" && (!defined($typology) || typology == $typology)] | order(order asc, year desc)${project}`,
);
export const projectBySlugQuery = defineQuery(`*[_type == "project" && slug.current == $slug][0]${project}`);
export const allProjectSlugsQuery = defineQuery(`*[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt}`);
export const servicesQuery = defineQuery(`*[_type == "service"] | order(order asc){..., "slug": slug.current}`);
export const testimonialsQuery = defineQuery(`*[_type == "testimonial" && permissionConfirmed == true]{_id, quote, name, role, company}`);
export const postsQuery = defineQuery(`*[_type == "post"] | order(publishedAt desc){..., "slug": slug.current, cover${picture}}`);
export const postBySlugQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0]{..., "slug": slug.current, cover${picture}, ${body}}`);
export const allPostSlugsQuery = defineQuery(`*[_type == "post" && defined(slug.current)]{"slug": slug.current, _updatedAt}`);
