"use client";

import { Section, Eyebrow } from "./Section";
import { LinkCard } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { ArrowRightIcon, CalendarIcon, SERVICE_ICONS } from "./icons";
import { SERVICES, NAP } from "@/lib/site";
import { serviceUI } from "@/lib/services-content";

export function ServicesHub() {
  const { t, lang } = useLang();
  const ui = serviceUI[lang];

  return (
    <main id="main">
      {/* Intro / definition */}
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[{ label: ui.breadcrumbHome, href: "/" }, { label: ui.breadcrumbServices }]}
          />
          <h1 className="t-display mt-6 max-w-3xl text-spruce text-balance">
            {ui.hubH1}
          </h1>
          <p className="t-lead mt-6 max-w-2xl text-muted">{ui.hubLead}</p>
        </div>
      </section>

      {/* All services */}
      <Section surface="parchment" aria-labelledby="all-services-title">
        <Eyebrow>{t.services.eyebrow}</Eyebrow>
        <h2 id="all-services-title" className="t-h2 mt-4 max-w-2xl text-spruce text-balance">
          {t.services.title}
        </h2>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const copy = t.services.items[s.slug];
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <li key={s.slug}>
                <LinkCard href={`/services/${s.slug}`} className="flex h-full flex-col">
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-sage text-spruce">
                      {Icon ? <Icon width={24} height={24} /> : null}
                    </span>
                    {s.lead ? (
                      <span className="t-mono-caption rounded-pill bg-spruce px-2.5 py-1 text-on-dark">
                        {t.services.eyebrow}
                      </span>
                    ) : (
                      <span className="t-mono-caption text-quiet">{s.code}</span>
                    )}
                  </div>
                  <h3 className="t-h3 mt-5 text-spruce">{copy?.name}</h3>
                  <p className="t-body mt-2 grow text-muted">{copy?.blurb}</p>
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

      {/* CTA */}
      <Section surface="spruce" aria-labelledby="hub-cta-title">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="hub-cta-title" className="t-h1 text-on-dark text-balance">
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
