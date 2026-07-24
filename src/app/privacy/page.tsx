import type { Metadata } from "next";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How MAVARI Creative Studio handles the information you share with us.",
  robots: { index: true, follow: true },
};

/**
 * Privacy - required legal surface (blueprint 20 sec 3). This draft describes the
 * site's actual data practices (the enquiry form and consent-gated analytics). It
 * is pending legal review and confirmation of the studio's legal entity and
 * retention periods (KNOWN_ISSUES.md); it does not assert unverified specifics.
 */
const SECTIONS: { heading: string; body: string[] }[] = [
  {
    heading: "What we collect",
    body: [
      "When you send an enquiry, we collect the details you provide: your name, optional company, email address, the service you are interested in, and your project brief.",
      "With your consent, we may also collect anonymous, aggregated usage analytics to understand how the site is used.",
    ],
  },
  {
    heading: "How we use it",
    body: [
      "We use your enquiry details only to respond to you about working together. We do not sell your information or add you to marketing lists without your explicit consent.",
    ],
  },
  {
    heading: "Who we share it with",
    body: [
      "Enquiry emails are delivered through our transactional email provider. Analytics, where enabled, are processed by our analytics provider. We do not store enquiries in our content management system.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "We keep enquiry correspondence only as long as needed to respond and, where relevant, to begin a working relationship. You can ask us to delete your details at any time.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "You can decline non-essential analytics, and you can ask us to access or delete the information you have shared. To make a request, use the contact page.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="pt-[clamp(150px,16vw,220px)] pb-[clamp(70px,8vw,120px)]">
          <Container size="reading">
            <Eyebrow tone="olive" rule>
              Privacy
            </Eyebrow>
            <h1 className="text-navy mt-6 text-[clamp(2.4rem,5vw,4rem)] leading-[1.02] tracking-[-0.025em]">
              Your information, handled with care.
            </h1>
            <div className="mt-[clamp(40px,5vw,64px)] space-y-[clamp(28px,3vw,40px)]">
              {SECTIONS.map((section) => (
                <div key={section.heading}>
                  <h2 className="font-display text-navy text-[clamp(1.4rem,2.4vw,1.9rem)]">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-text-muted text-[16px] leading-[1.7]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
