"use client";

import { Section, Eyebrow } from "./Section";
import { Card, LinkCard } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  CalendarIcon,
  PhoneIcon,
  SERVICE_ICONS,
} from "./icons";
import Link from "next/link";
import { NAP, getService } from "@/lib/site";
import { serviceUI, servicePages } from "@/lib/services-content";
import { guides } from "@/lib/guides-content";

export function ServiceDetail({ slug }: { slug: string }) {
  const { t, lang } = useLang();
  const ui = serviceUI[lang];
  const sp = servicePages[lang][slug];
  const meta = getService(slug);

  if (!sp || !meta) return null;

  const Icon = SERVICE_ICONS[meta.icon];
  const guide = meta.guide ? guides[lang][meta.guide] : undefined;
  const related = meta.related
    .map((rs) => ({ meta: getService(rs), copy: t.services.items[rs] }))
    .filter((r) => r.meta && r.copy);

  return (
    <main id="main">
      {/* ---------------- Header + definition (AEO payload) ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: ui.breadcrumbServices, href: "/services" },
              { label: t.services.items[slug]?.name ?? sp.h1 },
            ]}
          />

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-sage text-spruce">
                {Icon ? <Icon width={24} height={24} /> : null}
              </span>
              <h1 className="t-h1 mt-5 text-spruce text-balance">{sp.h1}</h1>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={NAP.bookingUrl} size="lg" withArrow>
                  {t.finalCta.ctaPrimary}
                </Button>
                <Button href="/services" variant="ghost" size="lg">
                  {ui.allServices}
                </Button>
              </div>
            </div>

            {/* Definition block — answer-first */}
            <aside className="rounded-card border border-line bg-sage p-6 sm:p-7">
              <p className="t-mono-caption text-spruce/70">{ui.inShort}</p>
              <p className="t-lead mt-3 text-spruce">{sp.definition}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* ---------------- What it is ---------------- */}
      <Section surface="parchment" aria-labelledby="what-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t.services.eyebrow}</Eyebrow>
            <h2 id="what-title" className="t-h2 mt-4 text-spruce text-balance">
              {ui.whatItIs}
            </h2>
          </div>
          <div>
            <p className="t-lead text-muted">{sp.whatItIs}</p>

            {sp.list && (
              <div className="mt-8">
                <p className="t-mono-caption text-muted">{sp.list.heading}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {sp.list.items.map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-pill bg-spruce" />
                      <span className="t-body text-ink/85">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {guide && meta.guide && (
              <p className="t-body mt-8 border-t border-line pt-6 text-muted">
                {ui.relatedGuideLabel}:{" "}
                <Link
                  href={`/guides/${meta.guide}`}
                  className="text-azure underline underline-offset-4 hover:opacity-70"
                >
                  {guide.h1}
                </Link>
              </p>
            )}
          </div>
        </div>
      </Section>

      {/* ---------------- Who it's for ---------------- */}
      <Section surface="stone" bordered aria-labelledby="who-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.services.eyebrow}</Eyebrow>
          <h2 id="who-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.whoItsFor}
          </h2>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 gap-y-5 sm:grid-cols-2">
          {sp.whoFor.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border border-line text-spruce">
                <CheckIcon width={16} height={16} />
              </span>
              <span className="t-body text-ink/85">{item}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Comparison table (where provided) ---------------- */}
      {sp.table && (
        <Section surface="parchment" bordered aria-labelledby="compare-title">
          <h2 id="compare-title" className="t-h2 max-w-2xl text-spruce text-balance">
            {sp.table.caption}
          </h2>
          <div className="mt-8 overflow-x-auto rounded-card border border-line">
            <table className="w-full border-collapse text-left">
              <caption className="sr-only">{sp.table.caption}</caption>
              <thead>
                <tr className="bg-stone">
                  {sp.table.columnHeaders.map((h, i) => (
                    <th
                      key={i}
                      scope="col"
                      className={`border-b border-line p-4 align-bottom ${
                        i === 0 ? "t-mono-caption text-muted" : "t-h3 text-[1.0625rem] text-spruce"
                      }`}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {sp.table.rows.map((row) => (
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
          {sp.table.footnote && (
            <p className="t-caption mt-4 text-muted">{sp.table.footnote}</p>
          )}
        </Section>
      )}

      {/* ---------------- How the at-home visit works ---------------- */}
      <Section surface="sage" aria-labelledby="how-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 id="how-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.howItWorks}
          </h2>
        </div>
        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
          {ui.steps.map((step, i) => (
            <li key={step.title} className="bg-sage p-7 lg:p-9">
              <span className="t-mono text-spruce/60">
                {String(i + 1).padStart(2, "0")} / 03
              </span>
              <h3 className="t-h3 mt-6 text-spruce">{step.title}</h3>
              <p className="t-body mt-3 text-spruce/80">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------------- Pricing ---------------- */}
      <Section surface="parchment" bordered aria-labelledby="pricing-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{ui.pricing}</Eyebrow>
            <h2 id="pricing-title" className="t-h2 mt-4 text-spruce text-balance">
              {ui.pricing}
            </h2>
          </div>
          <p className="t-lead text-muted">{ui.pricingBody}</p>
        </div>
      </Section>

      {/* ---------------- Disclaimer (where required) ---------------- */}
      {sp.disclaimer && (
        <Section surface="stone" bordered aria-labelledby="note-title">
          <div className="rounded-card border border-line bg-parchment p-6 sm:p-8">
            <p id="note-title" className="t-mono-caption text-muted">
              {ui.importantNote}
            </p>
            <p className="t-body mt-3 max-w-3xl text-ink/80">{sp.disclaimer}</p>
          </div>
        </Section>
      )}

      {/* ---------------- Your provider ---------------- */}
      <Section surface="parchment" bordered aria-labelledby="provider-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.providers.eyebrow}</Eyebrow>
          <h2 id="provider-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.yourProvider}
          </h2>
        </div>
        <Card className="mt-10 flex flex-col gap-6 sm:flex-row sm:items-start">
          <div className="shrink-0">
            <div className="flex h-24 w-24 items-center justify-center rounded-card border border-line bg-stone">
              <span className="t-display text-spruce/70" aria-hidden="true">
                M
              </span>
            </div>
          </div>
          <div>
            <h3 className="t-h3 text-spruce">{t.providers.marcus.name}</h3>
            <p className="t-mono mt-1 text-muted">
              {t.providers.marcus.credential}
            </p>
            <p className="t-body mt-4 max-w-2xl text-ink/80">{ui.providerBody}</p>
            <span className="t-mono-caption mt-5 inline-flex w-fit rounded-pill bg-sage px-3 py-1 text-spruce">
              {t.providers.director.label}
            </span>
          </div>
        </Card>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section surface="stone" bordered aria-labelledby="faq-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="t-h2 mt-4 text-spruce text-balance">
              {ui.faqHeading}
            </h2>
          </div>
          <div className="divide-y divide-line border-y border-line">
            {sp.faq.map((item) => (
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

      {/* ---------------- Related services ---------------- */}
      {related.length > 0 && (
        <Section surface="parchment" bordered aria-labelledby="related-title">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <Eyebrow>{t.services.eyebrow}</Eyebrow>
              <h2 id="related-title" className="t-h2 mt-4 text-spruce text-balance">
                {ui.relatedHeading}
              </h2>
            </div>
            <Link
              href="/services"
              className="t-mono inline-flex items-center gap-1.5 text-azure hover:opacity-70"
            >
              {ui.allServices}
              <ArrowRightIcon width={16} height={16} />
            </Link>
          </div>

          <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(({ meta: rm, copy }) => {
              const RIcon = rm ? SERVICE_ICONS[rm.icon] : undefined;
              return (
                <li key={rm!.slug}>
                  <LinkCard href={`/services/${rm!.slug}`} className="flex h-full flex-col">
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
      <Section surface="spruce" aria-labelledby="cta-title">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="cta-title" className="t-h1 text-on-dark text-balance">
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
