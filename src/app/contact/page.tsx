import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ContactForm } from "@/components/forms/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a conversation with MAVARI. We reply to every enquiry within two working days.",
};

/**
 * Contact - the exported Contact page (blueprint 12 sec 7.7): an auto-fit split
 * with contact information and a bordered form panel. The exported unverified
 * email and Stockholm address are omitted (blueprint 15 sec 5.1); the verified
 * response promise and a bounded set of safe details are shown. The response
 * time is the export's stated promise and is pending founder confirmation
 * (KNOWN_ISSUES.md).
 */
const DETAILS: { term: string; value: string }[] = [
  { term: "Response", value: "Within two working days" },
  { term: "Availability", value: "A handful of new partners each year" },
];

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="pt-[clamp(150px,16vw,220px)] pb-[clamp(60px,7vw,110px)]">
          <Container>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(320px,1fr))] items-start gap-[clamp(40px,6vw,90px)]">
              <div>
                <Eyebrow tone="olive" rule>
                  Contact
                </Eyebrow>
                <h1 className="text-navy mt-[26px] text-[clamp(2.8rem,6vw,5.4rem)] leading-none tracking-[-0.025em]">
                  Let&rsquo;s start
                  <br />
                  <span className="text-slate italic">a conversation.</span>
                </h1>
                <p className="text-text-muted mt-[30px] max-w-[30em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.6]">
                  We take on a handful of new partners each year. Tell us what you&rsquo;re building
                  &mdash; we reply to every enquiry within two working days.
                </p>
                <dl className="mt-[50px] grid max-w-[460px] grid-cols-2 gap-x-[30px] gap-y-7">
                  {DETAILS.map((detail) => (
                    <div key={detail.term} className="border-line-hairline border-t pt-3.5">
                      <dt className="text-text-muted mb-2 text-[11px] tracking-[0.16em] uppercase">
                        {detail.term}
                      </dt>
                      <dd className="text-navy text-[15.5px]">{detail.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="border-line-hairline bg-surface-paper border p-[clamp(28px,3vw,44px)]">
                <ContactForm />
              </div>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
