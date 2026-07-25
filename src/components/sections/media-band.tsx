import Image from "next/image";

import { ParallaxMedia } from "@/components/site/parallax-media";
import { Reveal } from "@/components/site/reveal";

/**
 * MediaBand - the exported immersive media band (blueprint 12 sec 7.2): an 82vh
 * full-width band with a display line. Per blueprint 13 Decision 006 the exported
 * gradient overlay is replaced by a flat navy surface (the system-wide no-gradient
 * rule); when a Sanity image lands, a single flat navy scrim protects the text -
 * never a gradient. The display line is the studio's approved design philosophy.
 */
export function MediaBand() {
  return (
    <section
      aria-label="Beautiful. Useful. Thoughtful."
      className="bg-surface-inverse-deep relative h-[82svh] overflow-hidden"
    >
      <ParallaxMedia>
        <Image
          src="/projects/jayvee/people-for-housing.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </ParallaxMedia>
      <div className="bg-navy/70 absolute inset-0" aria-hidden />
      <Reveal className="absolute inset-x-[var(--layout-gutter)] bottom-14">
        <h2 className="text-text-on-dark max-w-[16em] text-[clamp(2rem,4.6vw,4.4rem)] leading-[1.05] tracking-[-0.02em]">
          Beautiful. Useful. Thoughtful.
        </h2>
      </Reveal>
    </section>
  );
}
