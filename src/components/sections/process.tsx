import Image from "next/image";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { cn } from "@/lib/utils";

/**
 * Process - the exported navy four-step band (blueprint 12 sec 7.2): a full-bleed
 * inverse surface with three-column movement rows. Brand copy, no mock content.
 */
const PROCESS: readonly { number: string; title: string; description: string }[] = [
  {
    number: "01",
    title: "Listen",
    description:
      "We begin in silence \u2014 understanding your business, your customers, and the long arc you are building toward.",
  },
  {
    number: "02",
    title: "Shape",
    description:
      "We design the identity, the site, and the systems as one considered whole. Less, but better.",
  },
  {
    number: "03",
    title: "Build",
    description:
      "We craft with care and hand over work that is beautiful, useful, and easy to tend.",
  },
  {
    number: "04",
    title: "Tend",
    description:
      "We stay. A long-term partner who knows your brand and grows it, season after season.",
  },
];

export function Process() {
  return (
    <section className="bg-surface-inverse text-text-on-dark py-[clamp(90px,10vw,150px)]">
      <Container>
        <div className="mb-[clamp(40px,5vw,70px)] flex flex-wrap items-end justify-between gap-[30px]">
          <div>
            <Reveal>
              <Eyebrow tone="on-dark" number="03" rule>
                The Process
              </Eyebrow>
            </Reveal>
            <Reveal>
              <h2 className="text-text-on-dark mt-5 max-w-[12em] text-[clamp(2.2rem,4.4vw,4rem)] tracking-[-0.025em]">
                How we work &mdash; four movements.
              </h2>
            </Reveal>
          </div>
          <Image
            src="/brand/logo-icon-linen.png"
            alt=""
            aria-hidden
            width={240}
            height={300}
            className="h-16 w-auto opacity-50"
          />
        </div>
        {PROCESS.map((step, index) => (
          <Reveal
            key={step.number}
            className={cn(
              "border-line-on-dark grid grid-cols-1 items-baseline gap-[clamp(20px,5vw,80px)] border-t py-[clamp(30px,4vw,54px)] lg:grid-cols-[90px_minmax(0,1fr)_minmax(0,1.05fr)]",
              index === PROCESS.length - 1 && "border-line-on-dark border-b",
            )}
          >
            <div className="font-display text-sand text-[22px]">{step.number}</div>
            <h3 className="font-display text-linen text-[clamp(2.2rem,4vw,3.8rem)] leading-none tracking-[-0.02em]">
              {step.title}
            </h3>
            <p className="text-text-on-dark-muted max-w-[26em] text-[clamp(15px,1.2vw,17px)] leading-[1.6]">
              {step.description}
            </p>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}
