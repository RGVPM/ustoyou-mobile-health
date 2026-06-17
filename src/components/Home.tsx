"use client";

import { Section, Eyebrow } from "./Section";
import { Button } from "./Button";
import { Card, LinkCard } from "./Card";
import { useLang } from "./LanguageProvider";
import { ArrowRightIcon, CheckIcon, PhoneIcon, CalendarIcon, InstagramIcon, SERVICE_ICONS } from "./icons";
import { SERVICES, SERVICE_AREAS, NAP, SOCIAL_LINKS } from "@/lib/site";

export function Home() {
  const { t } = useLang();

  return (
    <main id="main">
      {/* ---------------- Hero ---------------- */}
      <section className="border-b border-line">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
          <div>
            <Eyebrow>{t.hero.eyebrow}</Eyebrow>
            <h1 className="t-display mt-5 text-spruce text-balance">
              {t.hero.h1}
            </h1>
            <p className="t-lead mt-6 max-w-xl text-muted">{t.hero.sub}</p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={NAP.bookingUrl} size="lg" withArrow>
                {t.hero.ctaPrimary}
              </Button>
              <Button href="#services" variant="ghost" size="lg">
                {t.hero.ctaSecondary}
              </Button>
            </div>

            <p className="t-caption mt-8 flex max-w-md items-start gap-2 text-muted">
              <CheckIcon
                width={16}
                height={16}
                className="mt-0.5 shrink-0 text-spruce"
              />
              {t.hero.note}
            </p>
          </div>

          {/* Real photography wins (DESIGN.md). Labeled placeholder until a
              candid in-home photo is shot — never a decorative illustration. */}
          <div className="relative mx-auto flex aspect-[5/6] w-full max-w-md items-center justify-center overflow-hidden rounded-lg border border-line bg-stone lg:max-w-none">
            <div className="px-6 text-center">
              <p className="t-mono-caption text-muted">{`{{TODO: photo}}`}</p>
              <p className="t-body mt-3 max-w-xs text-muted">{t.hero.photoNote}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- Services ---------------- */}
      <Section id="services" surface="parchment" aria-labelledby="services-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.services.eyebrow}</Eyebrow>
          <h2 id="services-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.services.title}
          </h2>
          <p className="t-lead mt-4 text-muted">{t.services.intro}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const copy = t.services.items[s.slug];
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <li key={s.slug}>
                <LinkCard
                  href={`/services/${s.slug}`}
                  className="flex h-full flex-col"
                >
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
                    {t.services.learnMore}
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

      {/* ---------------- How it works ---------------- */}
      <Section surface="stone" bordered aria-labelledby="how-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 id="how-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.how.title}
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
          {t.how.steps.map((step, i) => (
            <li key={step.title} className="bg-stone p-7 lg:p-9">
              <span className="t-mono text-muted">
                {String(i + 1).padStart(2, "0")} / 03
              </span>
              <h3 className="t-h3 mt-6 text-spruce">{step.title}</h3>
              <p className="t-body mt-3 text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------------- Why us ---------------- */}
      <Section surface="parchment" bordered aria-labelledby="why-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.why.eyebrow}</Eyebrow>
          <h2 id="why-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.why.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
          {t.why.points.map((point) => (
            <div key={point.title} className="flex gap-4">
              <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-line text-spruce">
                <CheckIcon width={18} height={18} />
              </span>
              <div>
                <h3 className="t-h3 text-spruce">{point.title}</h3>
                <p className="t-body mt-2 text-muted">{point.body}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* ---------------- Providers / trust ---------------- */}
      <Section id="about" surface="sage" aria-labelledby="about-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.providers.eyebrow}</Eyebrow>
          <h2 id="about-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.providers.title}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
          {/* Marcus De La Fuente */}
          <Card className="flex flex-col gap-6 sm:flex-row sm:items-start">
            {/* Photo placeholder — no real headshot to publish yet. */}
            <div className="shrink-0">
              <div className="flex h-28 w-28 items-center justify-center rounded-card border border-line bg-stone">
                <span className="t-display text-spruce/70" aria-hidden="true">
                  M
                </span>
              </div>
              <p className="t-mono-caption mt-2 max-w-28 text-muted">
                {/* {{TODO: real headshot of Marcus De La Fuente, FNP-BC}} */}
                photo: pending
              </p>
            </div>
            <div>
              <h3 className="t-h3 text-spruce">{t.providers.marcus.name}</h3>
              <p className="t-mono mt-1 text-muted">
                {t.providers.marcus.credential}
              </p>
              <p className="t-body mt-4 text-ink/80">{t.providers.marcus.bio}</p>
            </div>
          </Card>

          {/* Medical Director */}
          <Card surface="parchment" className="flex flex-col">
            <span className="t-mono-caption inline-flex w-fit rounded-pill bg-sage px-3 py-1 text-spruce">
              {t.providers.director.label}
            </span>
            <h3 className="t-h3 mt-5 text-spruce">{t.providers.director.name}</h3>
            <p className="t-body mt-3 text-muted">{t.providers.director.bio}</p>
          </Card>
        </div>
      </Section>

      {/* ---------------- Reviews ---------------- */}
      <Section surface="parchment" bordered aria-labelledby="reviews-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.reviews.eyebrow}</Eyebrow>
          <h2 id="reviews-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.reviews.title}
          </h2>
          <p className="t-lead mt-4 text-muted">{t.reviews.intro}</p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <li key={i}>
              <Card surface="stone" className="flex h-full flex-col">
                <div className="flex gap-1 text-quiet" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg
                      key={s}
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.4}
                    >
                      <path d="m12 4 2.3 5 5.5.5-4.2 3.7 1.3 5.4L12 20.7 7.1 23.6l1.3-5.4-4.2-3.7 5.5-.5Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="t-body mt-4 grow text-muted">
                  {t.reviews.placeholder}
                </blockquote>
                <p className="t-mono-caption mt-5 text-quiet">
                  — {t.reviews.attribution}
                </p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- FAQ ---------------- */}
      <Section id="faq" surface="stone" bordered aria-labelledby="faq-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="t-h2 mt-4 text-spruce text-balance">
              {t.faq.title}
            </h2>
          </div>

          <div className="divide-y divide-line border-y border-line">
            {t.faq.items.map((item) => (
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

      {/* ---------------- Service areas ---------------- */}
      <Section
        id="service-areas"
        surface="parchment"
        bordered
        aria-labelledby="areas-title"
      >
        <div className="max-w-2xl">
          <Eyebrow>{t.footer.areasHeading}</Eyebrow>
          <h2 id="areas-title" className="t-h2 mt-4 text-spruce text-balance">
            {NAP.addressLocality} &amp; surrounding communities
          </h2>
        </div>
        <ul className="mt-8 flex flex-wrap gap-2.5">
          {SERVICE_AREAS.map((area) => (
            <li
              key={area}
              className="t-body rounded-pill border border-line bg-stone px-4 py-2 text-ink"
            >
              {area}
            </li>
          ))}
        </ul>
      </Section>

      {/* ---------------- Final CTA ---------------- */}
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

      {/* ---------------- Follow on Instagram ---------------- */}
      {(() => {
        const ig = SOCIAL_LINKS.find((s) => s.key === "instagram");
        if (!ig) return null;
        return (
          <Section surface="stone" bordered aria-labelledby="social-title">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <Eyebrow>{t.social.eyebrow}</Eyebrow>
                <h2
                  id="social-title"
                  className="t-h2 mt-4 text-spruce text-balance"
                >
                  {t.social.heading}
                </h2>
                <p className="t-lead mt-4 text-muted">{t.social.body}</p>
              </div>
              <Button
                href={ig.href}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full shrink-0 sm:w-auto"
              >
                <InstagramIcon width={18} height={18} />
                {t.social.cta}
              </Button>
            </div>

            {/* Static placeholder tiles — NOT a live embed (protects LCP). */}
            <ul className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <li key={i}>
                  <a
                    href={ig.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.social.thumbAlt} — ${ig.handle}`}
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-card border border-line bg-parchment text-quiet transition-colors hover:border-spruce hover:text-spruce"
                  >
                    <InstagramIcon width={22} height={22} />
                    <span className="t-mono-caption px-2 text-center">
                      {/* {{TODO: IG thumbnail}} */}
                      {`{{TODO: IG thumbnail}}`}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Section>
        );
      })()}
    </main>
  );
}
