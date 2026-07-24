import Image from "next/image";

import { Reveal } from "@/components/site/reveal";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

const images = [
  {
    src: "/founders/instagram/couple.jpg",
    alt: "Jayvee and Pamela walking together in Nami Island, South Korea",
    className: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/founders/instagram/australia.jpg",
    alt: "Jayvee and Pamela beside Sydney Harbour and the Opera House",
    className: "md:col-span-1",
  },
  {
    src: "/founders/instagram/hanbok.jpg",
    alt: "Pamela in traditional Korean dress against a geometric palace facade",
    className: "md:col-span-1",
  },
] as const;

/** Founder-owned studio imagery. Travel is presented as a source of visual
 * perspective—not as a MAVARI service. */
export function StudioMedia() {
  return (
    <section className="bg-navy text-text-on-dark py-[clamp(56px,7vw,96px)]">
      <Container>
        <Reveal className="mb-8 flex flex-wrap items-end justify-between gap-5">
          <div>
            <Eyebrow tone="on-dark">Life informs the work</Eyebrow>
            <h2 className="text-text-on-dark mt-5 max-w-[13em] text-[clamp(2rem,4.3vw,4.1rem)] leading-[1.02]">
              Looking closely,
              <br />
              wherever we are.
            </h2>
          </div>
          <p className="text-text-on-dark-muted max-w-[34em] text-[14px] leading-[1.7]">
            Architecture, interiors, culture, and the pace of unfamiliar places sharpen how we see.
            Travel is personal—not a service—but the attention it teaches comes back into every
            identity, website, and campaign we make.
          </p>
        </Reveal>
        <div className="grid min-h-[70svh] grid-cols-1 gap-3 md:grid-cols-3 md:grid-rows-2">
          {images.map((image, index) => (
            <Reveal key={image.src} delay={index * 90} className={image.className}>
              <div className="bg-slate relative h-full min-h-[42svh] overflow-hidden md:min-h-0">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={
                    index === 0
                      ? "(min-width: 768px) 66vw, 100vw"
                      : "(min-width: 768px) 33vw, 100vw"
                  }
                  priority={index === 0}
                  className="object-cover"
                />
              </div>
            </Reveal>
          ))}
        </div>
        <p className="text-text-on-dark-muted mt-4 text-[11px] tracking-[0.12em] uppercase">
          Founder-owned imagery · South Korea and Australia
        </p>
      </Container>
    </section>
  );
}
