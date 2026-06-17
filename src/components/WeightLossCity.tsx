"use client";

import { Section, Eyebrow } from "./Section";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { NAP } from "@/lib/site";
import { telehealthUI, cityContent, getCity } from "@/lib/telehealth-content";
import {
  TexasBadge,
  CityHowSummary,
  MedsCrossLink,
  WhoSection,
  PricingSection,
  WhySection,
  FaqSection,
  RelatedMetros,
  DisclaimerCallout,
  CtaSection,
} from "./TelehealthSections";

export function WeightLossCity({ slug }: { slug: string }) {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  const city = cityContent[lang][slug];
  const meta = getCity(slug);

  if (!city || !meta) return null;

  const h1 = `${ui.cityH1Prefix}${meta.name}${ui.cityH1Suffix}`;

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: ui.breadcrumbTelehealth, href: "/telehealth" },
              { label: ui.breadcrumbWeightLoss, href: "/telehealth/weight-loss" },
              { label: meta.name },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <TexasBadge />
              <h1 className="t-h1 mt-5 text-spruce text-balance">{h1}</h1>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={NAP.bookingUrl} size="lg" withArrow>
                  {ui.bookVirtual}
                </Button>
                <Button href="/telehealth/weight-loss" variant="ghost" size="lg">
                  {ui.weightLossProgramLabel}
                </Button>
              </div>
            </div>
            <aside className="rounded-card border border-line bg-sage p-6 sm:p-7">
              <p className="t-mono-caption text-spruce/70">{ui.inShort}</p>
              <p className="t-lead mt-3 text-spruce">{city.definition}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Unique city intro + why virtual fits here */}
      <Section surface="parchment" aria-labelledby="city-intro-title">
        <div className="max-w-3xl">
          <Eyebrow>{ui.weightLossProgramLabel}</Eyebrow>
          <h2 id="city-intro-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.cityLinkPrefix}
            {meta.name}
          </h2>
          <p className="t-lead mt-5 text-muted">{city.intro}</p>
          <p className="t-body mt-4 text-ink/85">{city.whyHere}</p>
        </div>
      </Section>

      <CityHowSummary />
      <WhoSection />
      <PricingSection />
      <WhySection />
      <MedsCrossLink />
      <FaqSection faq={city.faq} />
      <RelatedMetros slugs={meta.related} />
      <DisclaimerCallout />
      <CtaSection />
    </main>
  );
}
