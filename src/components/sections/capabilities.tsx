import Link from "next/link";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * Capabilities - the exported four-column editorial capability rows (blueprint
 * 12 sec 7.2). NOTE: the four discipline groupings below are the export's
 * PROTOTYPE buckets (blueprint 10 Decision 005) shown to demonstrate the row
 * layout. Production maps to the approved nine-service list on the Services page
 * (blueprint 12 sec 7.5, blueprint 15 sec 4.2); these are not a redefinition of
 * scope. Copy is editorial and carries no mock client data.
 */
const CAPABILITIES: readonly { title: string; description: string }[] = [
  { title: "Websites", description: "Considered, fast, and easy to tend." },
  { title: "Branding", description: "Identities built to last a decade." },
  { title: "Marketing", description: "Quiet, editorial campaigns that convert." },
  { title: "Automation", description: "Smart systems that do the quiet work." },
];

export function Capabilities() {
  return (
    <section className="py-[clamp(90px,10vw,130px)]">
      <Container>
        <Reveal>
          <Eyebrow number="02" rule>
            Capabilities
          </Eyebrow>
        </Reveal>
        <Reveal>
          <h2 className="text-navy mt-5 mb-[60px] max-w-[11em] text-[clamp(2.2rem,4vw,3.6rem)] tracking-[-0.02em]">
            Four disciplines, one partner.
          </h2>
        </Reveal>
        <div>
          {CAPABILITIES.map((capability, index) => (
            <Reveal
              key={capability.title}
              delay={index * 70}
              className={cnRow(index === CAPABILITIES.length - 1)}
            >
              <div aria-hidden className="font-display text-sand-500 text-[18px]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-navy text-[clamp(1.6rem,2.6vw,2.4rem)]">
                {capability.title}
              </h3>
              <p className="text-text-muted text-[15.5px] leading-[1.55]">
                {capability.description}
              </p>
              <Link
                href="/services"
                className="mv-underline text-navy text-[12.5px] lg:justify-self-end"
              >
                Explore
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function cnRow(isLast: boolean) {
  return [
    "grid grid-cols-1 items-center gap-[clamp(16px,3vw,40px)] border-t border-line-hairline py-[clamp(24px,3vw,34px)] lg:grid-cols-[70px_minmax(0,1.1fr)_minmax(0,1.4fr)_auto]",
    isLast ? "border-b border-line-hairline" : "",
  ].join(" ");
}
