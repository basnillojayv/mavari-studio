import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { type ProjectFixture } from "@/data/content";
import { cn } from "@/lib/utils";

/**
 * SelectedWork - the exported selected-work rows (blueprint 12 sec 7.2 / 7.3):
 * alternating wide 16/10 media and a 34% text column. Projects come from the
 * development fixture (see src/data/dev-fixtures.ts) and are NOT real clients;
 * Sprint 3 replaces them with a Sanity query returning the same shape. Media is
 * the exported stone placeholder until hero images exist in the CMS.
 */
function WorkRow({
  project,
  index,
  flip,
}: {
  project: ProjectFixture;
  index: number;
  flip: boolean;
}) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <Reveal>
      <Link
        href="/work"
        aria-label={`${project.title} - view project`}
        className={cn(
          "mv-card flex flex-col gap-[clamp(24px,4vw,56px)] py-[50px] lg:items-stretch",
          flip ? "lg:flex-row-reverse" : "lg:flex-row",
        )}
      >
        <div className="mv-media aspect-[16/10] flex-1">
          <div className="h-full w-full bg-stone-300" />
        </div>
        <div className="flex flex-col justify-center gap-[14px] lg:basis-[34%]">
          <div className="font-display text-sand-500 text-[20px]">{number}</div>
          <h3 className="font-display text-navy text-[clamp(2rem,3vw,2.9rem)] leading-[1.02] tracking-[-0.02em]">
            {project.titleLines.map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h3>
          <div className="text-text-muted mt-1 text-[11.5px] tracking-[0.16em] uppercase">
            {project.category} <span aria-hidden>&middot;</span> {project.year}
          </div>
          <span className="mv-underline text-navy mt-4 inline-flex items-center gap-[9px] text-[13px]">
            View project
            <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}

export function SelectedWork({ projects }: { projects: ProjectFixture[] }) {
  return (
    <section id="work" className="pb-[100px]">
      <Container>
        <Reveal className="border-line-hairline flex items-baseline justify-between border-b pb-[22px]">
          <Eyebrow number="01" rule>
            Selected Work
          </Eyebrow>
          <Link href="/work" className="mv-underline text-text-muted text-[13px]">
            All projects
          </Link>
        </Reveal>
        {projects.map((project, index) => (
          <WorkRow key={project.id} project={project} index={index} flip={index % 2 === 1} />
        ))}
      </Container>
    </section>
  );
}
