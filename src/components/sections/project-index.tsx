"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { type ProjectFixture } from "@/data/content";
import { EASE_OUT } from "@/lib/motion";
import { cn } from "@/lib/utils";

type FilterId = "all" | "case-studies" | "websites" | "brand" | "marketing";

const FILTERS: readonly { id: FilterId; label: string }[] = [
  { id: "all", label: "All work" },
  { id: "case-studies", label: "Case studies" },
  { id: "websites", label: "Websites" },
  { id: "brand", label: "Brand identity" },
  { id: "marketing", label: "Marketing & social" },
];

function projectFilter(project: ProjectFixture): Exclude<FilterId, "all" | "case-studies"> {
  if (project.category.includes("Website")) return "websites";
  if (project.category.includes("Brand Identity")) return "brand";
  return "marketing";
}

function isCaseStudy(project: ProjectFixture) {
  return Boolean(project.body?.length);
}

function matchesFilter(project: ProjectFixture, filter: FilterId) {
  if (filter === "all") return true;
  if (filter === "case-studies") return isCaseStudy(project);
  return projectFilter(project) === filter;
}

function leadLabel(project: ProjectFixture) {
  if (project.leadCreative === "jayvee") return "Jayvee";
  if (project.leadCreative === "pamela") return "Pamela";
  if (project.leadCreative === "collaboration") return "Collaboration";
  return "MAVARI";
}

/** Owner-approved regular editorial tile grid with in-page filters. All
 * projects remain in the initial server render; filtering is enhancement. */
export function ProjectIndex({ projects }: { projects: ProjectFixture[] }) {
  const [activeFilter, setActiveFilter] = React.useState<FilterId>("all");
  const reduceMotion = useReducedMotion();
  const orderedProjects = React.useMemo(
    () => [...projects].sort((a, b) => Number(isCaseStudy(b)) - Number(isCaseStudy(a))),
    [projects],
  );
  const filteredProjects = React.useMemo(
    () => orderedProjects.filter((project) => matchesFilter(project, activeFilter)),
    [activeFilter, orderedProjects],
  );

  const counts = React.useMemo(
    () =>
      Object.fromEntries(
        FILTERS.map(({ id }) => [
          id,
          id === "all" ? projects.length : projects.filter((p) => matchesFilter(p, id)).length,
        ]),
      ) as Record<FilterId, number>,
    [projects],
  );

  return (
    <section className="pb-[clamp(80px,9vw,130px)]">
      <div className="border-line-hairline bg-linen/95 sticky top-[73px] z-30 border-y backdrop-blur-[12px]">
        <Container>
          <div
            className="flex min-h-[72px] items-center gap-7 overflow-x-auto"
            aria-label="Filter work"
          >
            {FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                aria-pressed={activeFilter === filter.id}
                aria-controls="work-project-grid"
                onClick={() => setActiveFilter(filter.id)}
                className={cn(
                  "font-interface text-text-muted relative min-h-11 shrink-0 text-[13px] transition-colors duration-[var(--duration-base)]",
                  activeFilter === filter.id && "text-navy",
                )}
              >
                {filter.label} <span className="text-text-muted ml-1">{counts[filter.id]}</span>
                <span
                  aria-hidden="true"
                  className={cn(
                    "bg-navy absolute inset-x-0 bottom-0 h-px origin-left transition-transform duration-[var(--duration-base)] ease-[var(--ease-out)]",
                    activeFilter === filter.id ? "scale-x-100" : "scale-x-0",
                  )}
                />
              </button>
            ))}
            <span className="sr-only" aria-live="polite">
              Showing {filteredProjects.length} projects
            </span>
          </div>
        </Container>
      </div>

      <Container className="pt-[clamp(44px,6vw,80px)]">
        <motion.div
          id="work-project-grid"
          layout={!reduceMotion}
          className="grid grid-cols-1 gap-x-[clamp(20px,3vw,42px)] gap-y-[clamp(44px,6vw,78px)] sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence initial={false} mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.article
                layout={!reduceMotion}
                key={project.id}
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                // Scroll-triggered rather than on-mount, so tiles below the fold
                // reveal as they are reached instead of finishing unseen.
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                exit={reduceMotion ? undefined : { opacity: 0, y: 12 }}
                transition={{ duration: reduceMotion ? 0 : 0.52, ease: EASE_OUT }}
              >
                <Link
                  href={`/work/${project.slug}`}
                  aria-label={`${project.title} - view project`}
                  className="mv-card group block"
                >
                  <div className="mv-media bg-surface-sunken relative aspect-[4/3] overflow-hidden">
                    <Image
                      src={project.imageSrc}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width: 1280px) 29vw, (min-width: 640px) 46vw, 100vw"
                      priority={index < 3 && activeFilter === "all"}
                      className="object-cover object-top"
                    />
                    {isCaseStudy(project) && (
                      <span className="bg-linen text-navy absolute top-4 left-4 px-3 py-2 text-[10px] tracking-[0.16em] uppercase">
                        Case study
                      </span>
                    )}
                  </div>
                  <div className="border-line-hairline border-t pt-5">
                    <div className="flex items-start justify-between gap-5">
                      <h2 className="text-navy text-[clamp(1.65rem,2.4vw,2.35rem)] leading-[1.04]">
                        {project.title}
                      </h2>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="mv-arrow text-navy mt-1 shrink-0"
                        size={18}
                        strokeWidth={1.5}
                      />
                    </div>
                    <p className="text-text-muted mt-3 text-[11.5px] tracking-[0.14em] uppercase">
                      {project.category}
                    </p>
                    <p className="text-text-muted mt-2 text-[12.5px]">
                      Lead creative: {leadLabel(project)}
                    </p>
                  </div>
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
}
