"use client";

import { Section, Eyebrow } from "./Section";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { CalendarIcon } from "./icons";
import { NAP } from "@/lib/site";
import { pricing, legalUI } from "@/lib/pages-content";

export function PricingPage() {
  const { t, lang } = useLang();
  const p = pricing[lang];

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: legalUI[lang].breadcrumbHome, href: "/" },
              { label: t.nav.pricing },
            ]}
          />
          <Eyebrow className="mt-6">{p.eyebrow}</Eyebrow>
          <h1 className="t-display mt-4 max-w-3xl text-spruce text-balance">
            {p.h1}
          </h1>
          <p className="t-lead mt-6 max-w-2xl text-muted">{p.lead}</p>
          <p className="t-body mt-4 max-w-2xl text-muted">{p.transparencyNote}</p>
        </div>
      </section>

      <Section surface="parchment" aria-labelledby="pricing-tables-title">
        <h2 id="pricing-tables-title" className="sr-only">
          {p.h1}
        </h2>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {p.tables.map((table) => (
            <div key={table.caption}>
              <h3 className="t-h3 text-spruce">{table.caption}</h3>
              <div className="mt-4 overflow-hidden rounded-card border border-line">
                <table className="w-full border-collapse text-left">
                  <caption className="sr-only">{table.caption}</caption>
                  <thead>
                    <tr className="bg-stone">
                      <th scope="col" className="t-mono-caption p-4 text-muted">
                        {p.serviceColumn}
                      </th>
                      <th
                        scope="col"
                        className="t-mono-caption p-4 text-right text-muted"
                      >
                        {p.priceColumn}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {table.rows.map((row) => (
                      <tr key={row.label} className="border-t border-line align-top">
                        <th scope="row" className="p-4 font-normal">
                          <span className="t-body text-ink">{row.label}</span>
                          {row.note && (
                            <span className="t-caption mt-0.5 block text-muted">
                              {row.note}
                            </span>
                          )}
                        </th>
                        <td className="t-mono p-4 text-right text-spruce whitespace-nowrap">
                          {row.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        <p className="t-body mt-10 max-w-2xl text-muted">{p.hsaNote}</p>
      </Section>

      {/* CTA */}
      <Section surface="spruce" aria-labelledby="pricing-cta-title">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="pricing-cta-title" className="t-h1 text-on-dark text-balance">
              {t.finalCta.title}
            </h2>
            <p className="t-lead mt-4 text-on-dark/75">{t.finalCta.body}</p>
          </div>
          <Button href={NAP.bookingUrl} variant="onDark" size="lg">
            <CalendarIcon width={18} height={18} />
            {t.finalCta.ctaPrimary}
          </Button>
        </div>
      </Section>
    </main>
  );
}
