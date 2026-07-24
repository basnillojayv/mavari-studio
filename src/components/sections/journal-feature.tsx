import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/site/reveal";
import { type JournalPostFixture } from "@/data/content";

/**
 * JournalFeature - the exported large feature story split (blueprint 11
 * JournalFeature, blueprint 12 sec 7.6): 1.4fr media / 1fr content.
 */
export function JournalFeature({ post }: { post: JournalPostFixture }) {
  return (
    <section className="pb-[clamp(70px,8vw,110px)]">
      <Container>
        <Link
          href={`/journal/${post.slug}`}
          className="mv-card border-line-hairline grid grid-cols-1 items-center gap-[clamp(24px,4vw,56px)] border-t pt-[clamp(30px,4vw,50px)] lg:grid-cols-[1.4fr_1fr]"
        >
          <div className="mv-media aspect-[16/10]">
            {post.imageSrc ? (
              <div className="relative h-full w-full bg-stone-300">
                <Image
                  src={post.imageSrc}
                  alt={post.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  className="object-cover"
                  priority
                />
              </div>
            ) : (
              <div className="h-full w-full bg-stone-300" aria-hidden />
            )}
          </div>
          <Reveal>
            <div className="text-olive text-[11px] tracking-[0.16em] uppercase">
              {post.format} <span aria-hidden>&middot;</span> Featured
            </div>
            <h2 className="font-display text-navy mt-3 mb-4 text-[clamp(2rem,3.4vw,3rem)] leading-[1.06] tracking-[-0.02em]">
              {post.title}
            </h2>
            <p className="text-text-muted mb-[18px] max-w-[28em] text-[16.5px] leading-[1.6]">
              {post.excerpt}
            </p>
            <div className="text-text-muted text-[12px] tracking-[0.14em] uppercase">
              {post.readingTimeMinutes} min <span aria-hidden>&middot;</span> {post.year}
            </div>
            <span className="mv-underline text-navy mt-5 inline-flex items-center gap-[9px] text-[13px]">
              Read essay
              <ArrowUpRight className="mv-arrow" size={16} strokeWidth={1.5} />
            </span>
          </Reveal>
        </Link>
      </Container>
    </section>
  );
}
