import { Fragment } from "react";

/** Visible breadcrumb trail. JSON-LD BreadcrumbList is emitted separately per page. */
export function Breadcrumb({
  items,
}: {
  items: { label: string; href?: string }[];
}) {
  return (
    <nav aria-label="Breadcrumb" className="t-mono-caption text-muted">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, i) => (
          <Fragment key={item.label}>
            {i > 0 && (
              <li aria-hidden="true" className="text-quiet">
                /
              </li>
            )}
            <li>
              {item.href ? (
                <a href={item.href} className="transition-colors hover:text-azure">
                  {item.label}
                </a>
              ) : (
                <span aria-current="page" className="text-spruce">
                  {item.label}
                </span>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
