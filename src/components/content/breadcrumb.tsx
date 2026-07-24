import Link from "next/link";

/**
 * Breadcrumb - the exported breadcrumb (blueprint 11 sec 4.3): uppercase, slash
 * separators, muted ancestors, navy current page. Required for projects and
 * journal articles (blueprint 07 sec 15). Rendered as an ordered list in a
 * labelled navigation region.
 */
export type Crumb = { label: string; href?: string };

export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-2 text-[12px] tracking-[0.1em] uppercase">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="mv-underline text-text-muted">
                {item.label}
              </Link>
            ) : (
              <span aria-current="page" className="text-navy">
                {item.label}
              </span>
            )}
            {index < items.length - 1 && (
              <span aria-hidden className="text-text-faint">
                /
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
