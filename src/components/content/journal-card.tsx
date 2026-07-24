import Link from "next/link";
import Image from "next/image";

import { type JournalPostFixture } from "@/data/content";

/**
 * JournalCard - the exported journal card (blueprint 11 sec 4.4): 4/3 media,
 * olive category, Agata title, muted reading metadata. Shared by the homepage
 * teaser and the Journal grid. Links to the article detail route.
 */
export function JournalCard({ post }: { post: JournalPostFixture }) {
  return (
    <Link href={`/journal/${post.slug}`} className="mv-card block">
      <div className="mv-media mb-[18px] aspect-[4/3] w-full">
        {post.imageSrc ? (
          <div className="relative h-full w-full bg-stone-300">
            <Image
              src={post.imageSrc}
              alt={post.imageAlt}
              fill
              sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div className="h-full w-full bg-stone-300" aria-hidden />
        )}
      </div>
      <div className="text-olive text-[11px] tracking-[0.16em] uppercase">{post.category}</div>
      <h3 className="font-display text-navy my-2 text-[clamp(1.3rem,1.8vw,1.7rem)] leading-[1.15]">
        {post.title}
      </h3>
      <div className="text-text-muted text-[12.5px]">
        {post.format} <span aria-hidden>&middot;</span> {post.readingTimeMinutes} min
      </div>
    </Link>
  );
}
