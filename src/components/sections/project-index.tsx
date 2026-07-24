import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/site/reveal";
import { type ProjectFixture } from "@/data/dev-fixtures";
import { cn } from "@/lib/utils";

/**
 * ProjectIndex - the exported Work index (blueprint 12 sec 7.3): alternating
 * 1.4fr/0.9fr media/text rows, wide (16/11) or tall (4/5) media per project.
 * Projects come from the development fixture (src/data/dev-fixtures.ts) and are
 * NOT real. Cards link to /work/{slug}; those detail routes are pending.
 */
function ProjectRow({ project, index }: { project: ProjectFixture; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <Link
        href={`/work/${project.slug}`}
        aria-label={`${project.title} - view project`}
        className={cn(
          "mv-card grid grid-cols-1 items-center gap-[clamp(24px,4vw,64px)] py-[clamp(40px,6vw,80px)]",
          flip ? "lg:grid-cols-[0.9fr_1.4fr]" : "lg:grid-cols-[1.4fr_0.9fr]",
        )}
      >
        <div
          className={cn(
            "mv-media",
            flip ? "lg:order-2" : "lg:order-1",
            project.aspect === "tall" ? "aspect-[4/5]" : "aspect-[16/11]",
          )}
        >
          <div className="h-full w-full bg-stone-300" />
        </div>
        <div className={flip ? "lg:order-1" : "lg:order-2"}>
          <div className="font-display text-sand-500 text-[20px]">{number}</div>
          <h2 className="font-display text-navy mt-[10px] mb-[14px] text-[clamp(2.2rem,3.6vw,3.4rem)] leading-[1.02] tracking-[-0.02em]">
            {project.title}
          </h2>
          <p className="text-text-muted mb-4 max-w-[26em] text-[16px] leading-[1.6]">
            {project.summary}
          </p>
          <div className="text-text-faint text-[11.5px] tracking-[0.16em] uppercase">
            {project.category} <span aria-hidden>&middot;</span> {project.year}
          </div>
          <span className="mv-underline text-navy mt-5 inline-flex items-center gap-[9px] text-[13px]">
            View project
            <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function ProjectIndex({ projects }: { projects: ProjectFixture[] }) {
  return (
    <section className="pb-10">
      <Container>
        <div className="border-line-hairline border-t">
          {projects.map((project, index) => (
            <ProjectRow key={project.id} project={project} index={index} />
          ))}
        </div>
      </Container>
    </section>
  );
}
