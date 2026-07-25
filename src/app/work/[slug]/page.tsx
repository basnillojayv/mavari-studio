import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { Button } from "@/components/ui/button";
import { EditorialSplit } from "@/components/ui/editorial-split";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/site/reveal";
import { Section } from "@/components/ui/section";
import { getProjectBySlug, getProjectSlugs } from "@/data/content";
import { cn } from "@/lib/utils";

const LEAD_CREATIVE_LABEL: Record<string, string> = {
  jayvee: "Jayvee",
  pamela: "Pamela",
  collaboration: "Collaboration",
};

type ProjectPageProps = { params: Promise<{ slug: string }> };

const portableTextComponents: PortableTextComponents = {
  block: {
    h2: ({ children }) => (
      <h2 className="text-navy mt-[clamp(42px,6vw,72px)] mb-5 text-[clamp(2rem,4vw,3.4rem)] leading-[1.04] tracking-[-0.02em] first:mt-0">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="text-navy mt-10 mb-4 text-[clamp(1.5rem,2.5vw,2.25rem)] leading-[1.1]">
        {children}
      </h3>
    ),
    normal: ({ children }) => (
      <p className="text-text-muted mb-5 max-w-[40em] text-[16px] leading-[1.75] last:mb-0">
        {children}
      </p>
    ),
    blockquote: ({ children }) => (
      <blockquote className="border-sand-400 text-navy font-display my-10 border-l pl-6 text-[clamp(1.6rem,3vw,2.5rem)] leading-[1.2]">
        {children}
      </blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => (
      <ul className="text-text-muted my-6 list-disc space-y-2 pl-5 text-[16px] leading-[1.7]">
        {children}
      </ul>
    ),
    number: ({ children }) => (
      <ol className="text-text-muted my-6 list-decimal space-y-2 pl-5 text-[16px] leading-[1.7]">
        {children}
      </ol>
    ),
  },
};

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
  const gallery = (project.gallery ?? []).filter((image) => image.src !== project.imageSrc);
  const process = project.process ?? [];
  const outcomes = project.outcomes ?? [];

  // Sections are conditional per project, so eyebrow numbers are counted at
  // render rather than hard-coded - a project without a case-study body still
  // reads 01, 02, 03 down the page.
  let sectionNumber = 0;
  const nextNumber = () => String(++sectionNumber).padStart(2, "0");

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
            {project.projectUrl && (
              <Button asChild variant="secondary" size="lg" className="mt-8">
                <a href={project.projectUrl} target="_blank" rel="noreferrer">
                  Visit published website
                  <ArrowUpRight size={17} strokeWidth={1.5} />
                </a>
              </Button>
            )}
          </Container>
        </section>
        <section className="pb-[clamp(60px,7vw,110px)]">
          <Container>
            <div
              className={cn(
                "relative w-full overflow-hidden bg-stone-300",
                // The project mockups are all ~4/3; the previous 16/10 box cropped
                // 18% of their height. The max-width keeps the hero at roughly its
                // former height while showing the whole design.
                project.aspect === "tall"
                  ? "aspect-[4/5] max-w-[760px]"
                  : "mx-auto aspect-[4/3] max-w-[980px]",
              )}
            >
              <Image
                src={project.imageSrc}
                alt={project.imageAlt}
                fill
                priority
                sizes={project.aspect === "tall" ? "760px" : "(min-width: 1024px) 980px, 100vw"}
                className="object-cover"
              />
            </div>
          </Container>
        </section>
        {project.body && project.body.length > 0 && (
          <Section tone="paper">
            <Container size="editorial">
              <EditorialSplit ratio="label-content">
                <Eyebrow number={nextNumber()} rule tone="olive">
                  Case study
                </Eyebrow>
                <Reveal className="max-w-[var(--layout-reading)]">
                  <PortableText value={project.body} components={portableTextComponents} />
                </Reveal>
              </EditorialSplit>
            </Container>
          </Section>
        )}
        {process.length > 0 && (
          <Section tone="inverse">
            <Container size="editorial">
              <EditorialSplit ratio="label-content">
                <Eyebrow number={nextNumber()} rule tone="on-dark">
                  How we made it
                </Eyebrow>
                <div>
                  <Reveal>
                    <h2 className="text-text-on-dark max-w-[14em] text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.06]">
                      The working method behind this project.
                    </h2>
                  </Reveal>
                  <ol className="border-line-on-dark mt-[clamp(32px,4vw,52px)] border-t">
                    {process.map((step, index) => (
                      <Reveal
                        key={step.number}
                        as="li"
                        delay={index * 80}
                        className="border-line-on-dark grid grid-cols-1 gap-2 border-b py-[clamp(22px,2.6vw,32px)] sm:grid-cols-[64px_minmax(0,10em)_1fr] sm:items-baseline sm:gap-8"
                      >
                        <span
                          aria-hidden
                          className="text-text-on-dark-muted font-interface text-xs tracking-[0.18em]"
                        >
                          {step.number}
                        </span>
                        <h3 className="text-text-on-dark text-[clamp(1.3rem,2vw,1.75rem)] leading-[1.15]">
                          {step.title}
                        </h3>
                        <p className="text-text-on-dark-muted max-w-[38em] text-[15px] leading-[1.7]">
                          {step.description}
                        </p>
                      </Reveal>
                    ))}
                  </ol>
                </div>
              </EditorialSplit>
            </Container>
          </Section>
        )}
        {/* paper, not sand: the olive eyebrow only clears WCAG AA contrast on the
            paper surface (olive on sand measures 4.1:1). */}
        {outcomes.length > 0 && (
          <Section tone="paper" spacing="compact">
            <Container size="editorial">
              <EditorialSplit ratio="label-content">
                <Eyebrow number={nextNumber()} rule tone="olive">
                  What it produced
                </Eyebrow>
                <ul className="grid gap-x-10 gap-y-0 sm:grid-cols-2">
                  {outcomes.map((outcome, index) => (
                    <Reveal
                      key={outcome}
                      as="li"
                      delay={index * 80}
                      variant="left"
                      className="border-line-soft text-navy border-b py-[clamp(18px,2.2vw,26px)] text-[clamp(1.05rem,1.5vw,1.25rem)] leading-[1.4]"
                    >
                      {outcome}
                    </Reveal>
                  ))}
                </ul>
              </EditorialSplit>
            </Container>
          </Section>
        )}
        {(project.contribution?.length || project.creditLine || project.clientName) && (
          <Section tone="inverse" spacing="compact">
            <Container size="editorial">
              <EditorialSplit ratio="label-content">
                <Eyebrow number={nextNumber()} rule tone="on-dark">
                  Project details
                </Eyebrow>
                <div className="grid gap-10 md:grid-cols-2">
                  {project.contribution && project.contribution.length > 0 && (
                    <div>
                      <h2 className="text-text-on-dark text-[clamp(1.6rem,2.8vw,2.4rem)]">
                        Contribution
                      </h2>
                      <ul className="border-line-on-dark mt-5 border-t">
                        {project.contribution.map((item) => (
                          <li
                            key={item}
                            className="border-line-on-dark text-text-on-dark-muted border-b py-3 text-[14px]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  <div>
                    <h2 className="text-text-on-dark text-[clamp(1.6rem,2.8vw,2.4rem)]">Context</h2>
                    <dl className="border-line-on-dark mt-5 border-t text-[14px]">
                      {project.clientName && (
                        <div className="border-line-on-dark grid grid-cols-[110px_1fr] gap-4 border-b py-3">
                          <dt className="text-text-on-dark-muted">Organization</dt>
                          <dd className="text-text-on-dark">{project.clientName}</dd>
                        </div>
                      )}
                      {project.creditLine && (
                        <div className="border-line-on-dark grid grid-cols-[110px_1fr] gap-4 border-b py-3">
                          <dt className="text-text-on-dark-muted">Credit</dt>
                          <dd className="text-text-on-dark">{project.creditLine}</dd>
                        </div>
                      )}
                    </dl>
                  </div>
                </div>
              </EditorialSplit>
            </Container>
          </Section>
        )}
        {gallery.length > 0 && (
          <Section spacing="compact">
            <Container>
              <Eyebrow number={nextNumber()} rule tone="olive">
                Project gallery
              </Eyebrow>
              <div className="mt-[clamp(32px,5vw,64px)] space-y-[clamp(24px,4vw,48px)]">
                {gallery.map((image, index) => (
                  <Reveal
                    key={`${image.src}-${index}`}
                    variant="scale"
                    className={cn(
                      "relative overflow-hidden bg-stone-300",
                      image.aspect === "tall"
                        ? "mx-auto aspect-[4/5] max-w-[760px]"
                        : image.aspect === "square"
                          ? "mx-auto aspect-square max-w-[900px]"
                          : "mx-auto aspect-[4/3] max-w-[980px]",
                    )}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes={image.aspect === "tall" ? "760px" : "(min-width: 1024px) 980px, 100vw"}
                      className="object-cover"
                    />
                  </Reveal>
                ))}
              </div>
            </Container>
          </Section>
        )}
        <section className="py-[clamp(60px,7vw,100px)]">
          <Container size="reading">
            <Link
              href="/work"
              className="mv-underline text-navy inline-flex items-center gap-[9px] text-[13px]"
            >
              <ArrowLeft className="mv-arrow" size={16} strokeWidth={1.5} />
              Back to all work
            </Link>
          </Container>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
