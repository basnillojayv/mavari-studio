import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { type TestimonialFixture } from "@/data/content";

/**
 * Testimonials - the exported centered quote stack (blueprint 12 sec 7.2).
 * Quotes come from the development fixture (see src/data/dev-fixtures.ts) and
 * are NOT real; production only returns consent-approved testimonials from Sanity
 * (blueprint 15 Decision 003). Uses figure/blockquote/figcaption semantics.
 */
export function Testimonials({ testimonials }: { testimonials: TestimonialFixture[] }) {
  return (
    <section className="py-[clamp(90px,10vw,140px)]">
      <Container size="editorial" className="max-w-[1100px]">
        <Reveal className="mb-[50px] flex justify-center">
          <Eyebrow number="04" rule>
            In their words
          </Eyebrow>
        </Reveal>
        <div className="grid gap-[clamp(50px,7vw,90px)]">
          {testimonials.map((testimonial) => (
            <figure key={testimonial.id} className="m-0 text-center">
              <blockquote className="m-0">
                <p className="font-display text-navy text-[clamp(1.7rem,3.2vw,2.7rem)] leading-[1.34] tracking-[-0.01em]">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
              </blockquote>
              <Reveal>
                <figcaption className="text-text-muted mt-6 text-xs tracking-[0.16em] uppercase">
                  {testimonial.authorName} <span aria-hidden>&middot;</span>{" "}
                  {testimonial.authorRole}, {testimonial.company}
                </figcaption>
              </Reveal>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
