"use client";

import Link from "next/link";
import { Section, Eyebrow } from "./Section";
import { LinkCard } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import {
  ArrowRightIcon,
  CalendarIcon,
  PhoneIcon,
  SERVICE_ICONS,
} from "./icons";
import { NAP, getService } from "@/lib/site";
import {
  guideUI,
  guides,
  getGuideMeta,
  type GuideBlock,
} from "@/lib/guides-content";

function BlockTable({
  table,
}: {
  table: Extract<GuideBlock, { kind: "table" }>["table"];
}) {
  return (
    <div className="mt-8 overflow-x-auto rounded-card border border-line">
      <table className="w-full border-collapse text-left">
        <caption className="sr-only">{table.caption}</caption>
        <thead>
          <tr className="bg-stone">
            {table.columnHeaders.map((h, i) => (
              <th
                key={i}
                scope="col"
                className={`border-b border-line p-4 align-bottom ${
                  i === 0
                    ? "t-mono-caption text-muted"
                    : "t-h3 text-[1.0625rem] text-spruce"
                }`}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row) => (
            <tr key={row.label} className="align-top">
              <th
                scope="row"
                className="border-b border-line p-4 t-body font-medium text-spruce"
              >
                {row.label}
              </th>
              {row.cells.map((cell, ci) => (
                <td
                  key={ci}
                  className="border-b border-line p-4 t-body text-muted"
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Block({ block, index }: { block: GuideBlock; index: number }) {
  const headingId = `section-${index}`;
  const surface = index % 2 === 0 ? "parchment" : "stone";

  return (
    <Section surface={surface} bordered aria-labelledby={headingId}>
      <div className="max-w-3xl">
        <h2 id={headingId} className="t-h2 text-spruce text-balance">
          {block.heading}
        </h2>

        {block.kind === "answer" && (
          <p className="t-lead mt-5 text-muted">{block.body}</p>
        )}

        {block.kind === "list" && (
          <>
            <p className="t-lead mt-5 text-muted">{block.body}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {block.items.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-spruce" />
                  <span className="t-body text-ink/85">{item}</span>
                </li>
              ))}
            </ul>
          </>
        )}

        {block.kind === "steps" && (
          <>
            {block.body && <p className="t-lead mt-5 text-muted">{block.body}</p>}
            <ol className="mt-8 flex flex-col gap-6">
              {block.steps.map((step, i) => (
                <li key={step.title} className="flex gap-4">
                  <span className="t-mono mt-0.5 shrink-0 text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <h3 className="t-h3 text-[1.125rem] text-spruce">
                      {step.title}
                    </h3>
                    <p className="t-body mt-1.5 text-muted">{step.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </>
        )}
      </div>

      {block.kind === "table" && (
        <div className="max-w-4xl">
          {block.body && <p className="t-lead mt-5 text-muted">{block.body}</p>}
          <BlockTable table={block.table} />
          {block.table.footnote && (
            <p className="t-caption mt-4 text-muted">{block.table.footnote}</p>
          )}
        </div>
      )}
    </Section>
  );
}

export function GuideArticle({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const ui = guideUI[lang];
  const guide = guides[lang][slug];
  const meta = getGuideMeta(slug);

  if (!guide || !meta) return null;

  const Icon = SERVICE_ICONS[meta.icon];
  const related = meta.related
    .map((rs) => ({ meta: getService(rs), copy: t.services.items[rs] }))
    .filter((r) => r.meta && r.copy);

  return (
    <main id="main">
      {/* ---------------- Header + answer (AEO payload) ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: ui.breadcrumbGuides, href: "/guides" },
              { label: guide.summary },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-sage text-spruce">
                {Icon ? <Icon width={24} height={24} /> : null}
              </span>
              <h1 className="t-h1 mt-5 text-spruce text-balance">{guide.h1}</h1>

              {/* Reviewer + last-updated attribution */}
              <div className="mt-6 flex flex-col gap-1.5">
                <p className="t-caption text-muted">
                  {ui.medicallyReviewedBy}{" "}
                  <span className="text-ink">{ui.reviewerName}</span>,{" "}
                  {ui.reviewerCredential}
                </p>
                <p className="t-mono-caption text-muted">
                  {ui.lastUpdated}: {ui.lastUpdatedDisplay}
                </p>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={NAP.bookingUrl} size="lg" withArrow>
                  {t.finalCta.ctaPrimary}
                </Button>
                <Button href="/guides" variant="ghost" size="lg">
                  {ui.allGuides}
                </Button>
              </div>
            </div>

            {/* Short answer block — answer-first */}
            <aside className="rounded-card border border-line bg-sage p-6 sm:p-7">
              <p className="t-mono-caption text-spruce/70">{ui.theShortAnswer}</p>
              <p className="t-lead mt-3 text-spruce">{guide.answer}</p>
            </aside>
          </div>

          <p className="t-caption mt-8 max-w-3xl text-muted">
            {ui.educationalNotice}
          </p>
        </div>
      </section>

      {/* ---------------- Article body ---------------- */}
      {guide.blocks.map((block, i) => (
        <Block key={block.heading} block={block} index={i} />
      ))}

      {/* ---------------- Disclaimer ---------------- */}
      <Section surface="stone" bordered aria-labelledby="guide-note-title">
        <div className="rounded-card border border-line bg-parchment p-6 sm:p-8">
          <p id="guide-note-title" className="t-mono-caption text-muted">
            {ui.importantNote}
          </p>
          <p className="t-body mt-3 max-w-3xl text-ink/80">{guide.disclaimer}</p>
        </div>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section surface="parchment" bordered aria-labelledby="guide-faq-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2
              id="guide-faq-title"
              className="t-h2 mt-4 text-spruce text-balance"
            >
              {ui.faqHeading}
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {guide.faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-spruce marker:content-['']">
                  <span className="t-h3 text-[1.125rem]">{item.q}</span>
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border border-line transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="t-body mt-3 max-w-2xl text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------- Related services (conversion path) ---------------- */}
      {related.length > 0 && (
        <Section surface="sage" aria-labelledby="guide-related-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2
              id="guide-related-title"
              className="t-h2 text-spruce text-balance"
            >
              {ui.relatedServicesHeading}
            </h2>
            <Link
              href="/guides"
              className="t-mono inline-flex items-center gap-1.5 text-azure hover:opacity-70"
            >
              {ui.allGuides}
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(({ meta: rm, copy }) => {
              const RIcon = rm ? SERVICE_ICONS[rm.icon] : undefined;
              return (
                <li key={rm!.slug}>
                  <LinkCard
                    href={`/services/${rm!.slug}`}
                    className="flex h-full flex-col"
                  >
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-pill bg-sage text-spruce">
                      {RIcon ? <RIcon width={22} height={22} /> : null}
                    </span>
                    <h3 className="t-h3 mt-5 text-spruce">{copy!.name}</h3>
                    <p className="t-body mt-2 grow text-muted">{copy!.blurb}</p>
                    <span className="t-mono mt-5 inline-flex items-center gap-1.5 text-azure">
                      {ui.viewService}
                      <ArrowRightIcon
                        width={16}
                        height={16}
                        className="transition-transform group-hover:translate-x-1"
                      />
                    </span>
                  </LinkCard>
                </li>
              );
            })}
          </ul>
        </Section>
      )}

      {/* ---------------- CTA ---------------- */}
      <Section surface="spruce" aria-labelledby="guide-cta-title">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="guide-cta-title" className="t-h1 text-on-dark text-balance">
              {t.finalCta.title}
            </h2>
            <p className="t-lead mt-4 text-on-dark/75">{t.finalCta.body}</p>
          </div>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button href={NAP.bookingUrl} variant="onDark" size="lg">
              <CalendarIcon width={18} height={18} />
              {t.finalCta.ctaPrimary}
            </Button>
            <a
              href={`tel:${NAP.phone}`}
              className="inline-flex items-center justify-center gap-2 rounded-pill border border-on-dark/40 px-7 py-3.5 text-base font-medium text-on-dark transition-colors hover:bg-on-dark/10"
            >
              <PhoneIcon width={18} height={18} />
              {t.finalCta.ctaSecondary}
            </a>
          </div>
        </div>
      </Section>
    </main>
  );
}
