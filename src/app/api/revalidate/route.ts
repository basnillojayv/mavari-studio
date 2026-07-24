import { timingSafeEqual } from "node:crypto";
import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";
import { z } from "zod";

import { readServerEnvironment } from "@/lib/env";

const payloadSchema = z.object({
  _type: z.enum([
    "project",
    "service",
    "journalPost",
    "testimonial",
    "faq",
    "person",
    "globalSettings",
    "navigation",
    "footer",
    "homePage",
    "workIndexPage",
    "studioPage",
    "servicesPage",
    "journalIndexPage",
    "contactPage",
  ]),
  slug: z.union([z.string(), z.object({ current: z.string() })]).optional(),
});

function secretsMatch(provided: string, expected: string) {
  const providedBytes = Buffer.from(provided);
  const expectedBytes = Buffer.from(expected);
  return (
    providedBytes.length === expectedBytes.length && timingSafeEqual(providedBytes, expectedBytes)
  );
}

function tagsFor(type: z.infer<typeof payloadSchema>["_type"], slug?: string) {
  switch (type) {
    case "project":
      return slug ? ["projects", `project:${slug}`] : ["projects"];
    case "service":
      return slug ? ["services", `service:${slug}`] : ["services"];
    case "journalPost":
      return slug ? ["journal", `journal:${slug}`] : ["journal"];
    case "testimonial":
      return ["testimonials"];
    case "faq":
      return ["faqs"];
    case "person":
      return ["people"];
    default:
      return ["globals"];
  }
}

export async function POST(request: Request) {
  const expectedSecret = readServerEnvironment().SANITY_REVALIDATE_SECRET;
  if (!expectedSecret) {
    return NextResponse.json(
      { revalidated: false, error: "Webhook is not configured." },
      { status: 503 },
    );
  }

  const providedSecret = request.headers.get("x-sanity-secret") ?? "";
  if (!secretsMatch(providedSecret, expectedSecret)) {
    return NextResponse.json({ revalidated: false, error: "Unauthorized." }, { status: 401 });
  }

  const parsed = payloadSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ revalidated: false, error: "Invalid payload." }, { status: 400 });
  }

  const slug = typeof parsed.data.slug === "string" ? parsed.data.slug : parsed.data.slug?.current;
  const tags = tagsFor(parsed.data._type, slug);
  tags.forEach((tag) => revalidateTag(tag, "max"));

  return NextResponse.json({ revalidated: true, tags });
}
