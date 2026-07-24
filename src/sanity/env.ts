import { publicEnvironment } from "@/lib/env";

export const sanityEnvironment = {
  apiVersion: publicEnvironment.NEXT_PUBLIC_SANITY_API_VERSION,
  dataset: publicEnvironment.NEXT_PUBLIC_SANITY_DATASET,
  projectId: publicEnvironment.NEXT_PUBLIC_SANITY_PROJECT_ID,
  studioUrl: publicEnvironment.NEXT_PUBLIC_SANITY_STUDIO_URL,
} as const;

export function requireSanityProjectId() {
  if (!sanityEnvironment.projectId) {
    throw new Error(
      "NEXT_PUBLIC_SANITY_PROJECT_ID is required before using Sanity Studio or content queries.",
    );
  }

  return sanityEnvironment.projectId;
}
