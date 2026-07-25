import { defineQuery } from "next-sanity";

/**
 * Typed GROQ queries (blueprint 18). These project only public fields and apply
 * the draft/archived/consent/future filters. Internal project migration metadata
 * is never selected. `sanity typegen` generates result types from these; the
 * content access layer (src/data/content.ts) will call them once Sanity is wired.
 */

const PROJECT_CARD = `
  "id": _id,
  "slug": slug.current,
  title,
  "titleLines": [title],
  "category": array::join(services[]->title, ", "),
  year,
  summary,
  "aspect": select(defined(aspect) => aspect, "wide"),
  featured,
  "imageSrc": heroImage.asset->url,
  "imageAlt": heroImage.alt,
  leadCreative
`;

export const featuredProjectsQuery = defineQuery(`
  *[_type == "project" && status == "published" && featured == true]
    | order(sortOrder asc, year desc)[0...10]{ ${PROJECT_CARD} }
`);

export const allProjectsQuery = defineQuery(`
  *[_type == "project" && status == "published"]
    | order(featured desc, sortOrder asc, year desc){ ${PROJECT_CARD} }
`);

export const projectBySlugQuery = defineQuery(`
  *[_type == "project" && status == "published" && slug.current == $slug][0]{
    ${PROJECT_CARD},
    clientName,
    projectUrl,
    creditLine,
    contribution,
    body,
    "gallery": gallery[]{
      "src": asset->url,
      "alt": alt,
      "aspect": "wide"
    }
  }
`);

export const projectSlugsQuery = defineQuery(`
  *[_type == "project" && status == "published" && defined(slug.current)].slug.current
`);

export const testimonialsQuery = defineQuery(`
  *[_type == "testimonial" && consentStatus == "approved"] | order(order asc){
    "id": _id, quote, authorName, authorRole, company, "consent": consentStatus
  }
`);

const JOURNAL_CARD = `
  "id": _id,
  "slug": slug.current,
  "category": coalesce(categories[0]->title, "Journal"),
  title,
  "format": select(defined(format) => format, "Essay"),
  "readingTimeMinutes": round(length(pt::text(body)) / 5 / 180) + 1,
  "year": string(dateTime(publishedAt).year),
  excerpt,
  featured,
  "imageSrc": coverImage.asset->url,
  "imageAlt": coverImage.alt
`;

export const journalPostsQuery = defineQuery(`
  *[_type == "journalPost" && publishedAt <= now()] | order(publishedAt desc){ ${JOURNAL_CARD} }
`);

export const featuredJournalPostQuery = defineQuery(`
  *[_type == "journalPost" && publishedAt <= now() && featured == true]
    | order(publishedAt desc)[0]{ ${JOURNAL_CARD} }
`);

export const journalPostBySlugQuery = defineQuery(`
  *[_type == "journalPost" && publishedAt <= now() && slug.current == $slug][0]{
    ${JOURNAL_CARD}, "body": body
  }
`);

export const journalSlugsQuery = defineQuery(`
  *[_type == "journalPost" && publishedAt <= now() && defined(slug.current)].slug.current
`);

export const servicesQuery = defineQuery(`
  *[_type == "service" && active == true] | order(order asc){
    "id": _id, "slug": slug.current, title, shortDescription, deliverables, order, active
  }
`);

export const foundersQuery = defineQuery(`
  *[_type == "person" && kind == "founder" && active == true] | order(order asc){
    "id": _id, attributionKey, name, role, disciplines, bio,
    "portraitSrc": portrait.asset->url, "portraitAlt": portrait.alt,
    "instagramUrl": socialLinks[platform match "instagram"][0].url,
    "instagramHandle": socialLinks[platform match "instagram"][0].handle
  }
`);

export const globalSettingsQuery = defineQuery(`
  *[_type == "globalSettings"][0]{
    studioName, publicEmail, location, enquiryResponsePromise, availabilityStatus, socialProfiles
  }
`);

export const navigationQuery = defineQuery(`*[_type == "navigation"][0]`);
export const footerQuery = defineQuery(`*[_type == "footer"][0]`);

export const pageContentQuery = defineQuery(`
  *[_id == $id][0]{
    eyebrow,
    heroLines,
    lead,
    responsePromise,
    availability
  }
`);
