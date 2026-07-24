import { describe, expect, it } from "vitest";

import { enquirySchema } from "@/lib/enquiry";

const valid = {
  name: "Ada Lovelace",
  company: "Analytical Engines",
  email: "ada@example.com",
  service: "website" as const,
  brief: "We are building a considered marketing site and need a long-term partner.",
  privacyAccepted: true as const,
};

describe("enquirySchema", () => {
  it("accepts a valid enquiry", () => {
    expect(enquirySchema.safeParse(valid).success).toBe(true);
  });

  it("rejects a brief shorter than 30 characters", () => {
    expect(enquirySchema.safeParse({ ...valid, brief: "too short" }).success).toBe(false);
  });

  it("rejects an invalid email", () => {
    expect(enquirySchema.safeParse({ ...valid, email: "not-an-email" }).success).toBe(false);
  });

  it("requires privacy acceptance", () => {
    expect(enquirySchema.safeParse({ ...valid, privacyAccepted: false }).success).toBe(false);
  });

  it("rejects an unknown service", () => {
    expect(enquirySchema.safeParse({ ...valid, service: "photography" }).success).toBe(false);
  });

  it("treats company as optional", () => {
    const withoutCompany = {
      name: valid.name,
      email: valid.email,
      service: valid.service,
      brief: valid.brief,
      privacyAccepted: valid.privacyAccepted,
    };
    expect(enquirySchema.safeParse(withoutCompany).success).toBe(true);
  });
});
