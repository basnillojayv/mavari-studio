import * as React from "react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

/**
 * PageHero - the exported inner-page hero (blueprint 11 sec 6, blueprint 12 sec
 * 6.1): olive eyebrow, a two-line Agata display, and an optional lead. Shared by
 * the Work / Studio / Services / Journal / Contact pages. `title` is a node so
 * each page supplies its own authored line groups (including the one approved
 * synthetic-italic slate line). `titleClassName` overrides the fluid hero size.
 */
export type PageHeroProps = {
  eyebrow: string;
  eyebrowNumber?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  titleClassName?: string;
};

export function PageHeroLines({ lines }: { lines: string[] }) {
  return lines.map((line, index) => (
    <React.Fragment key={`${line}-${index}`}>
      {index > 0 && <br />}
      <span className={index === lines.length - 1 && lines.length > 1 ? "text-slate italic" : ""}>
        {line}
      </span>
    </React.Fragment>
  ));
}

export function PageHero({ eyebrow, eyebrowNumber, title, lead, titleClassName }: PageHeroProps) {
  return (
    <section className="pt-[clamp(150px,16vw,220px)] pb-[clamp(40px,5vw,70px)]">
      <Container>
        <Eyebrow tone="olive" number={eyebrowNumber} rule>
          {eyebrow}
        </Eyebrow>
        <h1
          className={cn(
            "text-navy mt-[26px] text-[clamp(2.8rem,6.4vw,6rem)] leading-[0.98] tracking-[-0.025em]",
            titleClassName,
          )}
        >
          {title}
        </h1>
        {lead && (
          <p className="text-text-muted mt-[34px] max-w-[34em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.55]">
            {lead}
          </p>
        )}
      </Container>
    </section>
  );
}
