"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { type ProjectFixture } from "@/data/content";
import { cn } from "@/lib/utils";

const leadLabels = {
  jayvee: "Jayvee",
  pamela: "Pamela",
  collaboration: "Collaboration",
} as const;

/** Maximum case studies the scroll story pages through. */
const MAX_CASE_STUDIES = 10;

/** Evidence-based founder case studies presented as a progressive scroll story:
 * the section holds one viewport of scroll per study while the panel stays
 * pinned. Mobile, reduced-motion, and no-JavaScript render a complete card stack. */
export function SelectedWork({ projects }: { projects: ProjectFixture[] }) {
  const caseStudies = projects.slice(0, MAX_CASE_STUDIES);
  const section = React.useRef<HTMLElement>(null);
  const [enhanced, setEnhanced] = React.useState(false);
  const [active, setActive] = React.useState(0);
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start start", "end end"],
  });

  React.useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
    );
    const update = () => setEnhanced(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!enhanced || caseStudies.length === 0) return;
    setActive(Math.min(caseStudies.length - 1, Math.floor(progress * caseStudies.length)));
  });

  return (
    <section
      ref={section}
      id="work"
      className="bg-surface-inverse-deep text-text-on-dark relative"
      // One viewport of scroll per case study. `enhanced` is already gated on
      // lg + no-preference, so the tall track never applies on mobile.
      style={enhanced ? { height: `${caseStudies.length * 100}svh` } : undefined}
    >
      <Container
        className={cn(
          "py-[clamp(80px,9vw,130px)]",
          // pt clears the 73px fixed site header, which the pinned panel would
          // otherwise sit under for the whole length of the scroll track.
          enhanced && "lg:sticky lg:top-0 lg:flex lg:min-h-svh lg:flex-col lg:pt-[100px] lg:pb-10",
        )}
      >
        <div className="border-line-on-dark flex flex-wrap items-end justify-between gap-6 border-b pb-5">
          <div>
            <Eyebrow tone="on-dark" number="01" rule>
              Selected Case Studies
            </Eyebrow>
            <h2 className="text-text-on-dark mt-4 max-w-[12em] text-[clamp(2.2rem,4vw,3.7rem)] leading-[1.02]">
              Work with a story behind it.
            </h2>
          </div>
          <Link href="/work" className="mv-underline text-text-on-dark-muted text-[13px]">
            View all work
          </Link>
        </div>

        <div
          className={cn(
            "relative mt-10 grid gap-16",
            enhanced && "lg:min-h-0 lg:flex-1 lg:overflow-hidden",
          )}
        >
          {caseStudies.map((project, index) => {
            const isActive = index === active;
            const isRevealed = index <= active;
            const number = String(index + 1).padStart(2, "0");
            return (
              <article
                key={project.id}
                aria-hidden={enhanced && !isActive ? true : undefined}
                className={cn(
                  "grid grid-cols-1 items-center gap-[clamp(28px,5vw,76px)] lg:grid-cols-[1.15fr_0.85fr]",
                  enhanced && "lg:absolute lg:inset-0",
                  enhanced && !isActive && "lg:pointer-events-none",
                )}
                style={enhanced ? { zIndex: index + 1 } : undefined}
              >
                <div
                  className={cn(
                    // 4/3 matches the project mockups' natural ~1.31 ratio, so the
                    // full width of each design stays visible. The max-height is
                    // the pinned panel's own budget (viewport less the heading
                    // block, top offset, progress rule and padding) - without it
                    // the media outgrows the track and gets clipped at the bottom.
                    "mv-media bg-navy-800 relative aspect-[4/3] overflow-hidden lg:max-h-[calc(100svh-330px)]",
                    enhanced && "transition-[clip-path] duration-[900ms] ease-[var(--ease-out)]",
                  )}
                  style={
                    enhanced
                      ? { clipPath: isRevealed ? "inset(0% 0 0 0)" : "inset(0% 0 100% 0)" }
                      : undefined
                  }
                >
                  <Image
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 52vw, 100vw"
                    priority={index === 0}
                    className="object-cover object-top"
                  />
                </div>

                <div
                  className={cn(
                    enhanced &&
                      "transition-[opacity,transform,visibility] duration-[700ms] ease-[var(--ease-out)]",
                    enhanced &&
                      (isActive
                        ? "visible translate-y-0 opacity-100"
                        : "invisible translate-y-6 opacity-0"),
                  )}
                >
                  <Eyebrow tone="on-dark" number={number}>
                    Case study
                  </Eyebrow>
                  <h3 className="text-text-on-dark mt-5 text-[clamp(2.4rem,4.8vw,4.8rem)] leading-[0.98]">
                    {project.title}
                  </h3>
                  <p className="text-text-on-dark-muted mt-6 max-w-[30em] text-[clamp(1rem,1.35vw,1.15rem)] leading-[1.65]">
                    {project.summary}
                  </p>
                  <div className="border-line-on-dark mt-8 grid gap-4 border-t pt-5 text-xs tracking-[0.14em] uppercase sm:grid-cols-2">
                    <div>
                      <span className="text-text-on-dark-muted block">Discipline</span>
                      <span className="text-text-on-dark mt-1 block">{project.category}</span>
                    </div>
                    <div>
                      <span className="text-text-on-dark-muted block">Lead creative</span>
                      <span className="text-text-on-dark mt-1 block">
                        {project.leadCreative ? leadLabels[project.leadCreative] : "MAVARI"}
                      </span>
                    </div>
                  </div>
                  <Link
                    href={`/work/${project.slug}`}
                    tabIndex={enhanced && !isActive ? -1 : undefined}
                    className="mv-underline text-text-on-dark mt-8 inline-flex items-center gap-2 text-[13px]"
                  >
                    Read the case study
                    <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        {enhanced && (
          <div className="border-line-on-dark mt-7 h-px overflow-hidden bg-[rgb(247_244_238_/_0.16)]">
            <div
              className="bg-sand h-full origin-left transition-transform duration-[var(--duration-base)] ease-[var(--ease-standard)]"
              style={{ transform: `scaleX(${(active + 1) / Math.max(caseStudies.length, 1)})` }}
            />
          </div>
        )}
      </Container>
    </section>
  );
}
