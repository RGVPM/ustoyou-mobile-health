"use client";

import Link from "next/link";
import { Section, Eyebrow } from "./Section";
import { Card, LinkCard } from "./Card";
import { Button } from "./Button";
import { useLang } from "./LanguageProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  CalendarIcon,
  PhoneIcon,
  GlobeIcon,
} from "./icons";
import { NAP } from "@/lib/site";
import { telehealthUI, CITIES, getCity } from "@/lib/telehealth-content";

type Faq = { q: string; a: string };

/** Small "Texas residents only" pill — reinforces the licensing boundary. */
export function TexasBadge() {
  const { lang } = useLang();
  return (
    <span className="t-mono-caption inline-flex w-fit items-center gap-1.5 rounded-pill bg-sage px-3 py-1 text-spruce">
      <GlobeIcon width={14} height={14} />
      {telehealthUI[lang].texasOnly}
    </span>
  );
}

/** Full 5-step program (flagship). */
export function StepsSection() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="sage" aria-labelledby="how-title">
      <div className="max-w-2xl">
        <Eyebrow>{ui.telehealthHubLabel}</Eyebrow>
        <h2 id="how-title" className="t-h2 mt-4 text-spruce text-balance">
          {ui.howHeading}
        </h2>
      </div>
      <ol className="mt-10 flex flex-col gap-px overflow-hidden rounded-card border border-line bg-line">
        {ui.steps.map((step, i) => (
          <li
            key={step.title}
            className="flex flex-col gap-2 bg-sage p-6 sm:flex-row sm:gap-6 sm:p-7"
          >
            <span className="t-mono shrink-0 text-spruce/60 sm:w-16">
              {String(i + 1).padStart(2, "0")} / 05
            </span>
            <div>
              <h3 className="t-h3 text-[1.125rem] text-spruce">{step.title}</h3>
              <p className="t-body mt-1.5 text-spruce/80">{step.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

/** Cross-link to the semaglutide vs. tirzepatide guide. */
export function MedsCrossLink() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="parchment" bordered aria-labelledby="meds-title">
      <Card surface="stone" className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-2xl">
          <h2 id="meds-title" className="t-h3 text-spruce">
            {ui.medsHeading}
          </h2>
          <p className="t-body mt-2 text-muted">{ui.medsBody}</p>
        </div>
        <Link
          href="/guides/semaglutide-vs-tirzepatide"
          className="t-mono inline-flex shrink-0 items-center gap-1.5 text-azure hover:opacity-70"
        >
          {ui.medsLinkLabel}
          <ArrowRightIcon width={16} height={16} />
        </Link>
      </Card>
    </Section>
  );
}

export function WhoSection() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="parchment" bordered aria-labelledby="who-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>{ui.weightLossProgramLabel}</Eyebrow>
          <h2 id="who-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.whoHeading}
          </h2>
        </div>
        <div>
          <p className="t-lead text-muted">{ui.whoBody}</p>
          <ul className="mt-6 flex flex-col gap-3">
            {ui.whoItems.map((item) => (
              <li key={item} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border border-line text-spruce">
                  <CheckIcon width={16} height={16} />
                </span>
                <span className="t-body text-ink/85">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

export function PricingSection() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="stone" bordered aria-labelledby="pricing-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>{ui.pricingHeading}</Eyebrow>
          <h2 id="pricing-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.pricingHeading}
          </h2>
        </div>
        <p className="t-lead text-muted">{ui.pricingBody}</p>
      </div>
    </Section>
  );
}

export function WhySection() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="parchment" bordered aria-labelledby="why-title">
      <div className="max-w-2xl">
        <Eyebrow>{ui.weightLossProgramLabel}</Eyebrow>
        <h2 id="why-title" className="t-h2 mt-4 text-spruce text-balance">
          {ui.whyHeading}
        </h2>
      </div>
      <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2">
        {ui.whyItems.map((point) => (
          <div key={point.title} className="flex gap-4">
            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-pill border border-line text-spruce">
              <CheckIcon width={18} height={18} />
            </span>
            <div>
              <h3 className="t-h3 text-[1.125rem] text-spruce">{point.title}</h3>
              <p className="t-body mt-2 text-muted">{point.body}</p>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function FaqSection({ faq }: { faq: Faq[] }) {
  const { t, lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="stone" bordered aria-labelledby="faq-title">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Eyebrow>{t.faq.eyebrow}</Eyebrow>
          <h2 id="faq-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.faqHeading}
          </h2>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {faq.map((item) => (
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
  );
}

/** Flagship: grid of all 8 metros + San Antonio (in-home) note. */
export function MetrosGrid() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="sage" aria-labelledby="metros-title">
      <div className="max-w-2xl">
        <Eyebrow>{ui.telehealthHubLabel}</Eyebrow>
        <h2 id="metros-title" className="t-h2 mt-4 text-spruce text-balance">
          {ui.metrosHeading}
        </h2>
        <p className="t-lead mt-4 text-spruce/80">{ui.metrosBody}</p>
      </div>
      <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CITIES.map((c) => (
          <li key={c.slug}>
            <LinkCard
              href={`/telehealth/weight-loss/${c.slug}`}
              className="flex items-center justify-between gap-3"
            >
              <span className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-pill bg-sage text-spruce">
                  <GlobeIcon width={20} height={20} />
                </span>
                <span className="t-h3 text-[1.0625rem] text-spruce">{c.name}</span>
              </span>
              <ArrowRightIcon
                width={18}
                height={18}
                className="text-spruce transition-transform group-hover:translate-x-1"
              />
            </LinkCard>
          </li>
        ))}
      </ul>
      <p className="t-body mt-6 text-spruce/80">
        {ui.sanAntonioNote}{" "}
        <Link href="/services/weight-loss" className="text-azure underline underline-offset-4">
          {ui.sanAntonioLinkLabel}
        </Link>
        .
      </p>
    </Section>
  );
}

export function DisclaimerCallout() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="parchment" bordered aria-labelledby="disclaimer-title">
      <div className="rounded-card border border-line bg-stone p-6 sm:p-8">
        <p id="disclaimer-title" className="t-mono-caption text-muted">
          {ui.disclaimerLabel}
        </p>
        <p className="t-body mt-3 max-w-3xl text-ink/80">{ui.disclaimer}</p>
      </div>
    </Section>
  );
}

export function CtaSection() {
  const { t, lang } = useLang();
  const ui = telehealthUI[lang];
  return (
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
            {ui.bookVirtual}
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
  );
}

/** Condensed "how it works" for city pages — references the flagship. */
export function CityHowSummary() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  return (
    <Section surface="sage" aria-labelledby="city-how-title">
      <div className="max-w-2xl">
        <Eyebrow>{ui.telehealthHubLabel}</Eyebrow>
        <h2 id="city-how-title" className="t-h2 mt-4 text-spruce text-balance">
          {ui.howHeading}
        </h2>
        <p className="t-lead mt-4 text-spruce/80">{ui.howCityIntro}</p>
      </div>
      <ol className="mt-8 flex flex-col gap-2.5">
        {ui.steps.map((step, i) => (
          <li key={step.title} className="flex items-center gap-3">
            <span className="t-mono text-spruce/60">
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="t-body text-spruce">{step.title}</span>
          </li>
        ))}
      </ol>
      <Button
        href="/telehealth/weight-loss"
        variant="ghost"
        size="md"
        className="mt-8"
        withArrow
      >
        {ui.fullProgramLink}
      </Button>
    </Section>
  );
}

/** Related sibling metros for a city page (2–3) + link to the flagship. */
export function RelatedMetros({ slugs }: { slugs: string[] }) {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  const items = slugs.map((s) => getCity(s)).filter(Boolean);
  if (!items.length) return null;
  return (
    <Section surface="parchment" bordered aria-labelledby="related-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 id="related-title" className="t-h2 text-spruce text-balance">
          {ui.metrosHeading}
        </h2>
        <Link
          href="/telehealth/weight-loss"
          className="t-mono inline-flex items-center gap-1.5 text-azure hover:opacity-70"
        >
          {ui.weightLossProgramLabel}
          <ArrowRightIcon width={16} height={16} />
        </Link>
      </div>
      <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {items.map((c) => (
          <li key={c!.slug}>
            <LinkCard
              href={`/telehealth/weight-loss/${c!.slug}`}
              className="flex items-center justify-between gap-3"
            >
              <span className="t-body text-spruce">
                {ui.cityLinkPrefix}
                {c!.name}
              </span>
              <ArrowRightIcon
                width={18}
                height={18}
                className="text-spruce transition-transform group-hover:translate-x-1"
              />
            </LinkCard>
          </li>
        ))}
      </ul>
    </Section>
  );
}
