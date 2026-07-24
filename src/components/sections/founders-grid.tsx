import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Tag } from "@/components/ui/tag";
import { Reveal } from "@/components/site/reveal";
import { type FounderProfile } from "@/data/content";

/**
 * FoundersGrid - the exported team grid geometry (blueprint 11 TeamGrid,
 * blueprint 12 sec 7.4: auto-fit minimum 220px, 4/5 portraits) presenting the two
 * founders with balanced importance - one husband-and-wife studio, not competing
 * resumes. Portraits are placeholders: approved founder photography is required
 * (never stock or AI-generated) and is pending.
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
              {/* Portrait placeholder - approved founder photography pending. */}
              <div className="mb-[18px] aspect-[4/5] w-full bg-stone-300" />
              <div className="font-display text-navy text-[1.5rem]">{founder.name}</div>
              <div className="text-text-muted mt-1.5 text-[12px] tracking-[0.12em] uppercase">
                {founder.role}
              </div>
              <p className="text-text-muted mt-4 max-w-[26em] text-[15px] leading-[1.6]">
                {founder.bio}
              </p>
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
