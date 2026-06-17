"use client";

import { Section, Eyebrow } from "./Section";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { NAP } from "@/lib/site";
import { telehealthUI, weightLossTx } from "@/lib/telehealth-content";
import {
  TexasBadge,
  StepsSection,
  MedsCrossLink,
  WhoSection,
  PricingSection,
  WhySection,
  FaqSection,
  MetrosGrid,
  DisclaimerCallout,
  CtaSection,
} from "./TelehealthSections";

export function WeightLossTelehealth() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  const fp = weightLossTx[lang];

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: ui.breadcrumbTelehealth, href: "/telehealth" },
              { label: ui.breadcrumbWeightLoss },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <TexasBadge />
              <h1 className="t-h1 mt-5 text-spruce text-balance">{fp.h1}</h1>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href={NAP.bookingUrl} size="lg" withArrow>
                  {ui.bookVirtual}
                </Button>
                <Button href="/telehealth" variant="ghost" size="lg">
                  {ui.telehealthHubLabel}
                </Button>
              </div>
            </div>
            <aside className="rounded-card border border-line bg-sage p-6 sm:p-7">
              <p className="t-mono-caption text-spruce/70">{ui.inShort}</p>
              <p className="t-lead mt-3 text-spruce">{fp.definition}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section surface="parchment" aria-labelledby="intro-title">
        <div className="max-w-3xl">
          <Eyebrow>{ui.weightLossProgramLabel}</Eyebrow>
          <h2 id="intro-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.weightLossProgramLabel}
          </h2>
          <p className="t-lead mt-4 text-muted">{fp.intro}</p>
        </div>
      </Section>

      <StepsSection />
      <MedsCrossLink />
      <WhoSection />
      <PricingSection />
      <WhySection />
      <FaqSection faq={fp.faq} />
      <MetrosGrid />
      <DisclaimerCallout />
      <CtaSection />
    </main>
  );
}
