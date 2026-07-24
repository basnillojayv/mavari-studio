import { createClient } from "next-sanity";

import { requireSanityProjectId, sanityEnvironment } from "@/sanity/env";

export function createSanityClient(options?: { token?: string; preview?: boolean }) {
  return createClient({
    projectId: requireSanityProjectId(),
    dataset: sanityEnvironment.dataset,
    apiVersion: sanityEnvironment.apiVersion,
    useCdn: !options?.preview,
    perspective: options?.preview ? "previewDrafts" : "published",
    token: options?.token,
  });
}
