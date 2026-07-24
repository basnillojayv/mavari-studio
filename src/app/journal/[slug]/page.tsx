import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Container } from "@/components/ui/container";
import { Breadcrumb } from "@/components/content/breadcrumb";
import { getJournalPostBySlug, getJournalSlugs } from "@/data/content";

type ArticlePageProps = { params: Promise<{ slug: string }> };

// Keep post-build Sanity publishing and draft preview routable. Missing or
// future slugs still resolve through the shared getter and call notFound().
export const dynamicParams = true;

export async function generateStaticParams() {
  const slugs = await getJournalSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);
  if (!post) return {};
  return { title: post.title, description: post.excerpt };
}

/**
 * Journal article (blueprint 12 sec 7.6, blueprint 20 sec 6): /journal/{slug}.
 * Renders the article header, standfirst (excerpt) and reading metadata. The
 * article body is authored in the CMS (Portable Text); this page does not invent
 * article prose (blueprint 15 sec 9).
 */
export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getJournalPostBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <article>
          <section className="pt-[clamp(150px,16vw,220px)] pb-[clamp(30px,4vw,50px)]">
            <Container size="reading">
              <Breadcrumb items={[{ label: "Journal", href: "/journal" }, { label: post.title }]} />
              <div className="text-olive mt-8 text-[11px] tracking-[0.16em] uppercase">
                {post.category}
              </div>
              <h1 className="text-navy mt-4 text-[clamp(2.2rem,4.4vw,3.6rem)] leading-[1.06] tracking-[-0.02em]">
                {post.title}
              </h1>
              <div className="text-text-muted mt-6 text-[12px] tracking-[0.14em] uppercase">
                {post.format} <span aria-hidden>&middot;</span> {post.readingTimeMinutes} min{" "}
                <span aria-hidden>&middot;</span> {post.year}
              </div>
            </Container>
          </section>
          <section className="pb-[clamp(70px,8vw,120px)]">
            <Container size="reading">
              {post.imageSrc && (
                <div className="relative mb-[clamp(40px,5vw,70px)] aspect-[16/10] w-full bg-stone-300">
                  <Image
                    src={post.imageSrc}
                    alt={post.imageAlt}
                    fill
                    sizes="760px"
                    priority
                    className="object-cover"
                  />
                </div>
              )}
              <p className="text-navy text-[clamp(1.125rem,1.6vw,1.375rem)] leading-[1.5]">
                {post.excerpt}
              </p>
              <p className="text-text-muted mt-8 text-[16px] leading-[1.7]">
                The full article is authored in the CMS. This page renders the verified standfirst
                and reading metadata; the body is pending.
              </p>
              <Link
                href="/journal"
                className="mv-underline text-navy mt-10 inline-flex items-center gap-[9px] text-[13px]"
              >
                <ArrowLeft className="mv-arrow" size={16} strokeWidth={1.5} />
                Back to the Journal
              </Link>
            </Container>
          </section>
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
