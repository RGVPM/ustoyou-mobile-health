"use client";

import { Section, Eyebrow } from "./Section";
import { Card } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { PhoneIcon, CalendarIcon } from "./icons";
import { NAP } from "@/lib/site";
import { contact, legalUI } from "@/lib/pages-content";

export function ContactPage() {
  const { t, lang } = useLang();
  const c = contact[lang];

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: legalUI[lang].breadcrumbHome, href: "/" },
              { label: t.nav.contact },
            ]}
          />
          <Eyebrow className="mt-6">{c.eyebrow}</Eyebrow>
          <h1 className="t-display mt-4 max-w-3xl text-spruce text-balance">
            {c.h1}
          </h1>
          <p className="t-lead mt-6 max-w-2xl text-muted">{c.lead}</p>
        </div>
      </section>

      <Section surface="parchment" aria-labelledby="contact-details-title">
        <h2 id="contact-details-title" className="sr-only">
          {c.h1}
        </h2>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          {/* Details */}
          <Card className="flex flex-col gap-6">
            <address className="not-italic">
              <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <dt className="t-mono-caption text-muted">{c.phoneLabel}</dt>
                  <dd className="mt-1">
                    <a
                      href={`tel:${NAP.phone}`}
                      className="t-h3 text-[1.125rem] text-spruce hover:underline"
                    >
                      {NAP.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="t-mono-caption text-muted">{c.emailLabel}</dt>
                  <dd className="mt-1">
                    <a
                      href={`mailto:${NAP.email}`}
                      className="t-h3 text-[1.125rem] text-spruce hover:underline"
                    >
                      {NAP.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="t-mono-caption text-muted">{c.hoursLabel}</dt>
                  <dd className="t-body mt-1 text-ink/85">{c.hours}</dd>
                </div>
                <div>
                  <dt className="t-mono-caption text-muted">{c.areaLabel}</dt>
                  <dd className="t-body mt-1 text-ink/85">{c.area}</dd>
                </div>
              </dl>
            </address>
            <p className="t-caption border-t border-line pt-5 text-muted">
              {c.addressNote}
            </p>
          </Card>

          {/* Booking CTA */}
          <Card surface="stone" className="flex flex-col justify-center">
            <h3 className="t-h3 text-spruce">{c.bookHeading}</h3>
            <p className="t-body mt-2 text-muted">{c.bookBody}</p>
            <Button href={NAP.bookingUrl} size="lg" className="mt-6 w-full sm:w-auto">
              <CalendarIcon width={18} height={18} />
              {t.finalCta.ctaPrimary}
            </Button>
            <a
              href={`tel:${NAP.phone}`}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-pill border border-line px-7 py-3.5 text-base font-medium text-spruce transition-colors hover:border-spruce hover:bg-parchment"
            >
              <PhoneIcon width={18} height={18} />
              {t.finalCta.ctaSecondary}
            </a>
          </Card>
        </div>
      </Section>
    </main>
  );
}
