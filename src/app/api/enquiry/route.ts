import { NextResponse } from "next/server";

import { enquirySchema } from "@/lib/enquiry";
import { sendEnquiryEmail } from "@/lib/email";

/**
 * Enquiry route handler (blueprint 24 sec 4/7). Validates on the server from the
 * same schema as the client, applies same-origin, content-type, body-size,
 * honeypot, time-trap and rate-limit checks, then delivers via Resend. Public
 * errors are generic; provider/rate-limit detail is never revealed.
 *
 * NOTE: the rate limiter is in-memory and best-effort - production needs a
 * durable, shared store (see KNOWN_ISSUES.md).
 */
const MAX_BODY_BYTES = 20_000;
const MIN_FILL_MS = 2_000;
const RATE_LIMIT_MAX = 5;
const RATE_WINDOW_MS = 10 * 60_000;

const hits = new Map<string, number[]>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > RATE_LIMIT_MAX;
}

export async function POST(request: Request): Promise<Response> {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 403 });
    }
  }

  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 415 });
  }

  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, error: "too_large" }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_request" }, { status: 400 });
  }
  const record = (body ?? {}) as Record<string, unknown>;

  // Honeypot + minimum-fill-time: silently accept so bots learn nothing.
  if (typeof record.company_url === "string" && record.company_url.length > 0) {
    return NextResponse.json({ ok: true, delivered: false });
  }
  if (typeof record.startedAt === "number" && Date.now() - record.startedAt < MIN_FILL_MS) {
    return NextResponse.json({ ok: true, delivered: false });
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (isRateLimited(ip)) {
    return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });
  }

  const parsed = enquirySchema.safeParse(record);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  try {
    const result = await sendEnquiryEmail(parsed.data);
    return NextResponse.json({ ok: true, delivered: result.delivered });
  } catch {
    return NextResponse.json({ ok: false, error: "server" }, { status: 500 });
  }
}
