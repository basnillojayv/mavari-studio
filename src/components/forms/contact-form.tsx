"use client";

import * as React from "react";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { enquirySchema, ENQUIRY_SERVICE_OPTIONS, type EnquiryInput } from "@/lib/enquiry";

type Status = "idle" | "submitting" | "success" | "error";

/**
 * ContactForm - the exported enquiry form (blueprint 24). React Hook Form drives
 * interaction, Zod (the shared contract) validates on blur/submit, and the route
 * validates again. Errors attach to fields via aria-describedby; input is
 * preserved on failure; success uses the exported "Thank you" composition.
 */
export function ContactForm() {
  const [status, setStatus] = React.useState<Status>("idle");
  const [startedAt, setStartedAt] = React.useState(0);
  const [honeypot, setHoneypot] = React.useState("");

  // Stamp the first-interaction time for the server time-trap (blueprint 24 sec 7).
  const handleFirstInteraction = () => {
    if (startedAt === 0) {
      setStartedAt(Date.now());
    }
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
    mode: "onBlur",
    defaultValues: { name: "", company: "", email: "", service: "not-sure", brief: "" },
  });

  const onSubmit = async (values: EnquiryInput) => {
    setStatus("submitting");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          ...values,
          startedAt,
          company_url: honeypot,
        }),
      });
      const data = (await response.json().catch(() => ({}))) as { ok?: boolean };
      setStatus(response.ok && data.ok ? "success" : "error");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="flex min-h-[360px] flex-col justify-center text-center" role="status">
        <Image
          src="/brand/logo-icon-navy.png"
          alt=""
          aria-hidden
          width={240}
          height={300}
          className="mx-auto mb-6 h-14 w-auto"
        />
        <h3 className="font-display text-navy text-[40px]">Thank you.</h3>
        <p className="text-text-muted mt-3">We reply to every enquiry within two working days.</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit(onSubmit)}
      onFocusCapture={handleFirstInteraction}
      className="flex flex-col gap-6"
    >
      {/* Honeypot - hidden from users and assistive tech; bots that fill it are dropped. */}
      <div aria-hidden className="hidden">
        <label htmlFor="enquiry-company-url">Leave this field blank</label>
        <input
          id="enquiry-company-url"
          name="company_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(event) => setHoneypot(event.target.value)}
        />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Field
          label="Name"
          htmlFor="enquiry-name"
          required
          errorId="enquiry-name-error"
          error={errors.name?.message}
        >
          <Input
            id="enquiry-name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "enquiry-name-error" : undefined}
            placeholder="Your name"
            {...register("name")}
          />
        </Field>
        <Field
          label="Company"
          htmlFor="enquiry-company"
          errorId="enquiry-company-error"
          error={errors.company?.message}
        >
          <Input
            id="enquiry-company"
            autoComplete="organization"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "enquiry-company-error" : undefined}
            placeholder="Company (optional)"
            {...register("company")}
          />
        </Field>
      </div>

      <Field
        label="Email"
        htmlFor="enquiry-email"
        required
        errorId="enquiry-email-error"
        error={errors.email?.message}
      >
        <Input
          id="enquiry-email"
          type="email"
          autoComplete="email"
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? "enquiry-email-error" : undefined}
          placeholder="you@company.com"
          {...register("email")}
        />
      </Field>

      <Field
        label="What can we help with?"
        htmlFor="enquiry-service"
        required
        errorId="enquiry-service-error"
        error={errors.service?.message}
      >
        <Select
          id="enquiry-service"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "enquiry-service-error" : undefined}
          {...register("service")}
        >
          {ENQUIRY_SERVICE_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
      </Field>

      <Field
        label="Project brief"
        htmlFor="enquiry-brief"
        required
        description="A sentence or two on what you are building and its timeline."
        descriptionId="enquiry-brief-description"
        errorId="enquiry-brief-error"
        error={errors.brief?.message}
      >
        <Textarea
          id="enquiry-brief"
          rows={5}
          aria-invalid={Boolean(errors.brief)}
          aria-describedby={
            [errors.brief ? "enquiry-brief-error" : null, "enquiry-brief-description"]
              .filter(Boolean)
              .join(" ") || undefined
          }
          placeholder="Tell us about your project and its timeline."
          {...register("brief")}
        />
      </Field>

      <div className="flex flex-col gap-2.5">
        <div className="flex items-start gap-3">
          <Checkbox
            id="enquiry-privacy"
            aria-invalid={Boolean(errors.privacyAccepted)}
            aria-describedby={errors.privacyAccepted ? "enquiry-privacy-error" : undefined}
            {...register("privacyAccepted")}
          />
          <label htmlFor="enquiry-privacy" className="text-text-muted text-[13.5px] leading-[1.5]">
            I agree that MAVARI may use these details to respond to my enquiry, as described in the{" "}
            <a href="/privacy" className="mv-underline text-navy">
              privacy notice
            </a>
            .
          </label>
        </div>
        {errors.privacyAccepted && (
          <p
            id="enquiry-privacy-error"
            role="alert"
            className="text-navy text-[12.5px] font-medium"
          >
            {errors.privacyAccepted.message}
          </p>
        )}
      </div>

      {status === "error" && (
        <p role="alert" className="text-navy text-[13.5px]">
          Something went wrong sending your enquiry. Your details are still here - please try again.
        </p>
      )}

      <Button type="submit" variant="primary" fullWidth disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Send enquiry"}
      </Button>
    </form>
  );
}
