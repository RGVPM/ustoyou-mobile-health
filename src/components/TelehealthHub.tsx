"use client";

import { Section, Eyebrow } from "./Section";
import { LinkCard } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { ArrowRightIcon, LeafIcon } from "./icons";
import { NAP } from "@/lib/site";
import {
  telehealthUI,
  telehealthHub,
  weightLossTx,
} from "@/lib/telehealth-content";
import { TexasBadge, FaqSection, DisclaimerCallout, CtaSection } from "./TelehealthSections";

export function TelehealthHub() {
  const { lang } = useLang();
  const ui = telehealthUI[lang];
  const hub = telehealthHub[lang];

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: ui.breadcrumbTelehealth },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
            <div>
              <TexasBadge />
              <h1 className="t-h1 mt-5 text-spruce text-balance">{hub.h1}</h1>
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
              <p className="t-lead mt-3 text-spruce">{hub.definition}</p>
            </aside>
          </div>
        </div>
      </section>

      {/* Intro */}
      <Section surface="parchment" aria-labelledby="intro-title">
        <div className="max-w-3xl">
          <Eyebrow>{ui.telehealthHubLabel}</Eyebrow>
          <h2 id="intro-title" className="t-h2 mt-4 text-spruce text-balance">
            {ui.telehealthHubLabel}
          </h2>
          <p className="t-lead mt-4 text-muted">{hub.intro}</p>
        </div>
      </Section>

      {/* Offering: virtual weight loss */}
      <Section surface="stone" bordered aria-labelledby="offerings-title">
        <h2 id="offerings-title" className="t-h2 max-w-2xl text-spruce text-balance">
          {ui.metrosHeading}
        </h2>
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <li>
            <LinkCard href="/telehealth/weight-loss" className="flex h-full flex-col">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-sage text-spruce">
                <LeafIcon width={24} height={24} />
              </span>
              <h3 className="t-h3 mt-5 text-spruce">{weightLossTx[lang].h1}</h3>
              <p className="t-body mt-2 grow text-muted">
                {weightLossTx[lang].definition}
              </p>
              <span className="t-mono mt-5 inline-flex items-center gap-1.5 text-azure">
                {ui.weightLossProgramLabel}
                <ArrowRightIcon
                  width={16}
                  height={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </LinkCard>
          </li>
        </ul>
      </Section>

      <FaqSection faq={hub.faq} />
      <DisclaimerCallout />
      <CtaSection />
    </main>
  );
}
