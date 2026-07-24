import type { SchemaTypeDefinition } from "sanity";

import { accessibleImage } from "./objects/accessibleImage";
import { cta } from "./objects/cta";
import { portableBody } from "./objects/portableBody";
import { seo } from "./objects/seo";

import { category } from "./documents/category";
import { faq } from "./documents/faq";
import { journalPost } from "./documents/journalPost";
import { person } from "./documents/person";
import { project } from "./documents/project";
import { service } from "./documents/service";
import { testimonial } from "./documents/testimonial";

import { footer } from "./singletons/footer";
import { globalSettings } from "./singletons/globalSettings";
import { navigation } from "./singletons/navigation";
import {
  contactPage,
  homePage,
  journalIndexPage,
  servicesPage,
  studioPage,
  workIndexPage,
} from "./singletons/pages";

/** Singleton document type names (one editable instance each). */
export const SINGLETON_TYPES = [
  "homePage",
  "workIndexPage",
  "studioPage",
  "servicesPage",
  "journalIndexPage",
  "contactPage",
  "globalSettings",
  "navigation",
  "footer",
] as const;

export const schemaTypes: SchemaTypeDefinition[] = [
  // Objects
  seo,
  accessibleImage,
  portableBody,
  cta,
  // Documents
  person,
  category,
  service,
  project,
  journalPost,
  testimonial,
  faq,
  // Singletons
  homePage,
  workIndexPage,
  studioPage,
  servicesPage,
  journalIndexPage,
  contactPage,
  globalSettings,
  navigation,
  footer,
];
