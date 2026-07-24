import { z } from "zod";

const publicEnvironmentSchema = z.object({
  NEXT_PUBLIC_SITE_URL: z.url().default("http://localhost:3000"),
  NEXT_PUBLIC_SANITY_PROJECT_ID: z.string().trim().optional(),
  NEXT_PUBLIC_SANITY_DATASET: z.string().trim().min(1).default("staging"),
  NEXT_PUBLIC_SANITY_API_VERSION: z.string().trim().min(1).default("2026-07-24"),
  NEXT_PUBLIC_SANITY_STUDIO_URL: z.url().default("http://localhost:3333"),
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().trim().optional(),
});

export const publicEnvironment = publicEnvironmentSchema.parse({
  NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL,
  NEXT_PUBLIC_SANITY_PROJECT_ID: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID,
  NEXT_PUBLIC_SANITY_DATASET: process.env.NEXT_PUBLIC_SANITY_DATASET,
  NEXT_PUBLIC_SANITY_API_VERSION: process.env.NEXT_PUBLIC_SANITY_API_VERSION,
  NEXT_PUBLIC_SANITY_STUDIO_URL: process.env.NEXT_PUBLIC_SANITY_STUDIO_URL,
  NEXT_PUBLIC_GA_MEASUREMENT_ID: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
});

const serverEnvironmentSchema = z.object({
  SANITY_API_READ_TOKEN: z.string().trim().optional(),
  SANITY_REVALIDATE_SECRET: z.string().trim().optional(),
  SANITY_PREVIEW_SECRET: z.string().trim().optional(),
  RESEND_API_KEY: z.string().trim().optional(),
  RESEND_FROM_EMAIL: z.email().optional(),
  RESEND_TO_EMAIL: z.email().optional(),
});

export function readServerEnvironment() {
  return serverEnvironmentSchema.parse({
    SANITY_API_READ_TOKEN: process.env.SANITY_API_READ_TOKEN,
    SANITY_REVALIDATE_SECRET: process.env.SANITY_REVALIDATE_SECRET,
    SANITY_PREVIEW_SECRET: process.env.SANITY_PREVIEW_SECRET,
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    RESEND_FROM_EMAIL: process.env.RESEND_FROM_EMAIL,
    RESEND_TO_EMAIL: process.env.RESEND_TO_EMAIL,
  });
}
