import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { readServerEnvironment } from "@/lib/env";

const querySchema = z.object({
  secret: z.string().min(1),
  redirect: z.string().startsWith("/").default("/"),
});

export async function GET(request: Request) {
  const url = new URL(request.url);
  const parsed = querySchema.safeParse({
    secret: url.searchParams.get("secret"),
    redirect: url.searchParams.get("redirect") ?? "/",
  });
  const expectedSecret = readServerEnvironment().SANITY_PREVIEW_SECRET;

  if (!parsed.success || !expectedSecret || parsed.data.secret !== expectedSecret) {
    return new Response("Unauthorized.", { status: 401 });
  }

  const destination = new URL(parsed.data.redirect, url.origin);
  if (destination.origin !== url.origin) {
    return new Response("Invalid redirect.", { status: 400 });
  }

  const mode = await draftMode();
  mode.enable();
  redirect(destination.pathname + destination.search);
}
