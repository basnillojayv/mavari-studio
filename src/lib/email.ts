import "server-only";
import { Resend } from "resend";

import { readServerEnvironment } from "@/lib/env";
import { serviceLabel, type EnquiryInput } from "@/lib/enquiry";

/**
 * Resend transactional adapter for enquiries (blueprint 24 secs 5, 11). Sends a
 * single internal notification with an escaped HTML body and a plain-text
 * version, replyTo set to the enquirer. When Resend is not configured the
 * enquiry is accepted without delivery (safe local development) and no personal
 * brief is logged (blueprint 24 sec 8).
 */
export type EnquiryDeliveryResult = { delivered: boolean; id: string | null };

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function sendEnquiryEmail(input: EnquiryInput): Promise<EnquiryDeliveryResult> {
  const env = readServerEnvironment();
  const label = serviceLabel(input.service);

  if (!env.RESEND_API_KEY || !env.RESEND_FROM_EMAIL || !env.RESEND_TO_EMAIL) {
    console.info("[enquiry] Resend is not configured; enquiry accepted without email delivery.");
    return { delivered: false, id: null };
  }

  const company = input.company?.trim() ? input.company.trim() : "-";
  const text = [
    "New enquiry via mavari.studio",
    "",
    `Name: ${input.name}`,
    `Company: ${company}`,
    `Email: ${input.email}`,
    `Service: ${label}`,
    "",
    "Brief:",
    input.brief,
  ].join("\n");

  const html = [
    "<h2>New enquiry via mavari.studio</h2>",
    `<p><strong>Name:</strong> ${escapeHtml(input.name)}</p>`,
    `<p><strong>Company:</strong> ${escapeHtml(company)}</p>`,
    `<p><strong>Email:</strong> ${escapeHtml(input.email)}</p>`,
    `<p><strong>Service:</strong> ${escapeHtml(label)}</p>`,
    "<p><strong>Brief:</strong></p>",
    `<p>${escapeHtml(input.brief).replaceAll("\n", "<br>")}</p>`,
  ].join("");

  const resend = new Resend(env.RESEND_API_KEY);
  const { data, error } = await resend.emails.send({
    from: env.RESEND_FROM_EMAIL,
    to: env.RESEND_TO_EMAIL,
    replyTo: input.email,
    subject: `New enquiry - ${input.name}`,
    text,
    html,
  });

  if (error) {
    // Log the provider error name only, never the brief (blueprint 24 sec 8/9).
    console.error("[enquiry] delivery failed:", error.name);
    throw new Error("Enquiry delivery failed");
  }

  return { delivered: true, id: data?.id ?? null };
}
