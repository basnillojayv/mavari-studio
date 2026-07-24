import { createClient, type QueryParams } from "next-sanity";
import { draftMode } from "next/headers";

import { readServerEnvironment } from "@/lib/env";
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

/**
 * Shared published-content fetcher. Tag-based caching keeps Sanity publishing
 * independent from application deploys; the revalidation webhook can invalidate
 * the same stable tags without components knowing anything about Sanity.
 */
export async function sanityFetch<TResult>({
  query,
  params = {},
  tags = [],
}: {
  query: string;
  params?: QueryParams;
  tags?: string[];
}) {
  const { isEnabled: preview } = await draftMode();
  const token = preview ? readServerEnvironment().SANITY_API_READ_TOKEN : undefined;

  if (preview && !token) {
    throw new Error("SANITY_API_READ_TOKEN is required while Draft Mode is enabled.");
  }

  const client = createSanityClient({ preview, token });

  return client.fetch<TResult>(query, params, {
    ...(preview
      ? { cache: "no-store" as const }
      : {
          cache: "force-cache" as const,
          next: {
            revalidate: false,
            tags,
          },
        }),
  });
}
