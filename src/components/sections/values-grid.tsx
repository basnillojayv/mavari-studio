import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";

/**
 * ValuesGrid - the exported values grid (blueprint 11 ValuesGrid, blueprint 12
 * sec 7.4): auto-fit minimum 240px. Editorial brand values.
 */
export function ValuesGrid({ values }: { values: { title: string; description: string }[] }) {
  return (
    <section className="py-[clamp(90px,10vw,140px)]">
      <Container>
        <Reveal>
          <Eyebrow number="01" rule>
            What we value
          </Eyebrow>
        </Reveal>
        <div className="mt-[50px] grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-[clamp(30px,4vw,54px)]">
          {values.map((value, index) => (
            <Reveal
              key={value.title}
              delay={index * 60}
              className="border-line-hairline border-t pt-[22px]"
            >
              <div aria-hidden className="font-display text-sand-500 text-[18px]">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="font-display text-navy mt-3 mb-2 text-[1.7rem]">{value.title}</h3>
              <p className="text-text-muted text-[14.5px] leading-[1.55]">{value.description}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
