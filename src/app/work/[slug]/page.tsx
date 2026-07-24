import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { getProjectBySlug, getProjectSlugs } from "@/data/content";
import { cn } from "@/lib/utils";

const LEAD_CREATIVE_LABEL: Record<string, string> = {
  jayvee: "Jayvee",
  pamela: "Pamela",
  collaboration: "Collaboration",
};

type ProjectPageProps = { params: Promise<{ slug: string }> };

// Keep post-build Sanity publishing and draft preview routable. Missing or
// archived slugs still resolve through the shared getter and call notFound().
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getProjectSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return {};
  return { title: project.title, description: project.summary };
}

/**
 * Project detail (blueprint 12 sec 7.3, blueprint 20 sec 6): /work/{slug}. Renders
 * the verified summary, category and optional lead-creative attribution (kept
 * secondary). The full case study and imagery are authored in the CMS; internal
 * migration metadata is never exposed.
 */
export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <section className="pt-[clamp(150px,16vw,220px)] pb-[clamp(40px,5vw,70px)]">
          <Container>
            <Breadcrumb items={[{ label: "Work", href: "/work" }, { label: project.title }]} />
            <div className="text-text-muted mt-8 text-[11.5px] tracking-[0.16em] uppercase">
              {project.category}
              {project.year && (
                <>
                  {" "}
                  <span aria-hidden>&middot;</span> {project.year}
                </>
              )}
            </div>
            <h1 className="text-navy mt-4 text-[clamp(2.8rem,6.4vw,6rem)] leading-none tracking-[-0.025em]">
              {project.title}
            </h1>
            <p className="text-text-muted mt-[30px] max-w-[34em] text-[clamp(1rem,1.4vw,1.1875rem)] leading-[1.55]">
              {project.summary}
            </p>
            {project.leadCreative && (
              <p className="text-text-muted mt-6 text-[12px] tracking-[0.16em] uppercase">
                Lead Creative{" "}
                <span className="text-navy">{LEAD_CREATIVE_LABEL[project.leadCreative]}</span>
              </p>
            )}
          </Container>
        </section>
        <section className="pb-[clamp(60px,7vw,110px)]">
          <Container>
            <div
              className={cn(
                "relative w-full overflow-hidden bg-stone-300",
                project.aspect === "tall" ? "aspect-[4/5] max-w-[760px]" : "aspect-[16/10]",
              )}
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                priority
                sizes={project.aspect === "tall" ? "760px" : "100vw"}
                className="object-cover"
              />
            </div>
            <div className="mx-auto mt-[clamp(60px,8vw,110px)] max-w-[var(--layout-reading)]">
              <p className="text-text-muted text-[16px] leading-[1.7]">
                The full case study for this project is authored in the CMS. This page renders its
                verified summary and attribution; the detailed story and imagery are pending.
              </p>
              <Link
                href="/work"
                className="mv-underline text-navy mt-8 inline-flex items-center gap-[9px] text-[13px]"
              >
                <ArrowLeft className="mv-arrow" size={16} strokeWidth={1.5} />
                Back to all work
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
