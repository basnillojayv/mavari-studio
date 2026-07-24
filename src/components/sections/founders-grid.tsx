import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Tag } from "@/components/ui/tag";
import { Reveal } from "@/components/site/reveal";
import { type FounderProfile } from "@/data/content";

/**
 * FoundersGrid - the exported team grid geometry (blueprint 11 TeamGrid,
 * blueprint 12 sec 7.4: auto-fit minimum 220px, 4/5 portraits) presenting the two
 * founders with balanced importance - one husband-and-wife studio, not competing
 * resumes. Portraits are founder-owned source assets migrated from their public
 * portfolios; Sanity replaces these development paths in production.
 */
export function FoundersGrid({ founders }: { founders: FounderProfile[] }) {
  return (
    <section className="pb-[clamp(90px,10vw,140px)]">
      <Container>
        <Reveal>
          <Eyebrow number="02" rule>
            The founders
          </Eyebrow>
        </Reveal>
        <div className="mt-[46px] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[clamp(24px,3vw,48px)]">
          {founders.map((founder, index) => (
            <Reveal key={founder.id} delay={index * 70}>
              <div className="bg-navy relative mb-[18px] aspect-[4/5] w-full overflow-hidden">
                <Image
                  src={founder.portraitSrc}
                  alt={founder.portraitAlt}
                  fill
                  sizes="(min-width: 1024px) 42vw, 90vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="font-display text-navy text-[1.5rem]">{founder.name}</div>
              <div className="text-text-muted mt-1.5 text-[12px] tracking-[0.12em] uppercase">
                {founder.role}
              </div>
              <p className="text-text-muted mt-4 max-w-[26em] text-[15px] leading-[1.6]">
                {founder.bio}
              </p>
              {founder.instagramUrl && founder.instagramHandle && (
                <a
                  href={founder.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mv-underline text-navy mt-4 inline-flex items-center gap-2 text-[13px]"
                >
                  {founder.instagramHandle}
                  <ArrowUpRight aria-hidden="true" size={14} strokeWidth={1.5} />
                </a>
              )}
              <ul className="mt-4 flex list-none flex-wrap gap-2 p-0">
                {founder.disciplines.map((discipline) => (
                  <li key={discipline}>
                    <Tag variant="quiet">{discipline}</Tag>
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
