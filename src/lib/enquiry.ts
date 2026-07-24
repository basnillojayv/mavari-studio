import { z } from "zod";

/**
 * Shared enquiry contract (blueprint 24). Used by the client form (React Hook
 * Form) and the server route so validation is identical on both sides.
 */

export const ENQUIRY_SERVICE_VALUES = [
  "brand-identity",
  "website",
  "creative-marketing",
  "social-media",
  "automation",
  "not-sure",
] as const;

export const ENQUIRY_SERVICE_OPTIONS: {
  value: (typeof ENQUIRY_SERVICE_VALUES)[number];
  label: string;
}[] = [
  { value: "brand-identity", label: "Brand Identity" },
  { value: "website", label: "Website Design & Development" },
  { value: "creative-marketing", label: "Creative Marketing" },
  { value: "social-media", label: "Social Media & Instagram" },
  { value: "automation", label: "GoHighLevel Automation" },
  { value: "not-sure", label: "Not sure yet" },
];

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100),
  company: z.string().trim().max(120).optional(),
  email: z
    .string()
    .trim()
    .min(3, "Please enter a valid email address.")
    .max(254)
    .regex(/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Please enter a valid email address."),
  service: z.enum(ENQUIRY_SERVICE_VALUES),
  brief: z
    .string()
    .trim()
    .min(30, "Please tell us a little more - at least 30 characters.")
    .max(5000),
  privacyAccepted: z.literal(true, {
    message: "Please accept the privacy notice to continue.",
  }),
});

export type EnquiryInput = z.infer<typeof enquirySchema>;

export function serviceLabel(value: string): string {
  return ENQUIRY_SERVICE_OPTIONS.find((option) => option.value === value)?.label ?? value;
}
