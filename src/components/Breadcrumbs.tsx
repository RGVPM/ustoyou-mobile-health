import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { Crumb } from "@/lib/jsonld";

/** Visual breadcrumbs. JSON-LD BreadcrumbList is emitted separately by pages. */
export function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="container-page pt-6">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[var(--color-muted)]">
        {crumbs.map((c, i) => {
          const last = i === crumbs.length - 1;
          const path = c.url.replace(/^https?:\/\/[^/]+/, "") || "/";
          return (
            <li key={c.url} className="flex items-center gap-1.5">
              {i > 0 && <ChevronRight className="h-3.5 w-3.5" aria-hidden />}
              {last ? (
                <span aria-current="page" className="font-medium text-[var(--color-ink-soft)]">
                  {c.name}
                </span>
              ) : (
                <Link href={path} className="transition-colors hover:text-[var(--color-primary)]">
                  {c.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
