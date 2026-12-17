import { defineQuery } from "next-sanity";

const image = "{..., asset->{_ref, metadata{lqip, dimensions{width, height}}}}";
export const siteSettingsQuery = defineQuery(`*[_type == "siteSettings" && _id == "siteSettings"][0]{..., defaultSeo{..., ogImage${image}}}`);
export const featuredProjectsQuery = defineQuery(`*[_type == "project" && featured == true] | order(order asc, year desc){..., "slug": slug.current, cover${image}, gallery[]${image}}`);
export const projectsByTypologyQuery = defineQuery(`*[_type == "project" && (!defined($typology) || typology == $typology)] | order(order asc, year desc){..., "slug": slug.current, cover${image}, gallery[]${image}}`);
export const projectBySlugQuery = defineQuery(`*[_type == "project" && slug.current == $slug][0]{..., "slug": slug.current, cover${image}, gallery[]${image}}`);
export const allProjectSlugsQuery = defineQuery(`*[_type == "project" && defined(slug.current)]{"slug": slug.current, _updatedAt}`);
export const servicesQuery = defineQuery(`*[_type == "service"] | order(order asc){..., "slug": slug.current}`);
export const testimonialsQuery = defineQuery(`*[_type == "testimonial" && permissionConfirmed == true]{_id, quote, name, role, company}`);
export const postsQuery = defineQuery(`*[_type == "post"] | order(publishedAt desc){..., "slug": slug.current, cover${image}, body[]{..., asset->{_ref, metadata{lqip, dimensions{width, height}}}}}`);
export const postBySlugQuery = defineQuery(`*[_type == "post" && slug.current == $slug][0]{..., "slug": slug.current, cover${image}, body[]{..., asset->{_ref, metadata{lqip, dimensions{width, height}}}}}`);
export const allPostSlugsQuery = defineQuery(`*[_type == "post" && defined(slug.current)]{"slug": slug.current, _updatedAt}`);
