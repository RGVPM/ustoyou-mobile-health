"use client";

import { Section, Eyebrow } from "./Section";
import { Card } from "./Card";
import { Button } from "./Button";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { CalendarIcon } from "./icons";
import { NAP } from "@/lib/site";
import { about, legalUI } from "@/lib/pages-content";

export function AboutPage() {
  const { t, lang } = useLang();
  const a = about[lang];

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-6xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: legalUI[lang].breadcrumbHome, href: "/" },
              { label: t.nav.about },
            ]}
          />
          <Eyebrow className="mt-6">{a.eyebrow}</Eyebrow>
          <h1 className="t-display mt-4 max-w-3xl text-spruce text-balance">
            {a.h1}
          </h1>
          <p className="t-lead mt-6 max-w-2xl text-muted">{a.lead}</p>
        </div>
      </section>

      {/* Practice story */}
      <Section surface="parchment" aria-labelledby="story-title">
        <div className="max-w-3xl">
          <Eyebrow>{a.eyebrow}</Eyebrow>
          <h2 id="story-title" className="t-h2 mt-4 text-spruce text-balance">
            {a.storyHeading}
          </h2>
          <div className="mt-6 flex flex-col gap-5">
            {a.story.map((p, i) => (
              <p key={i} className="t-lead text-muted">
                {p}
              </p>
            ))}
          </div>
        </div>
      </Section>

      {/* Care team (E-E-A-T) */}
      <Section surface="stone" bordered aria-labelledby="team-title">
        <div className="max-w-2xl">
          <Eyebrow>{t.providers.eyebrow}</Eyebrow>
          <h2 id="team-title" className="t-h2 mt-4 text-spruce text-balance">
            {a.teamHeading}
          </h2>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Marcus De La Fuente — FNP-BC */}
          <Card surface="parchment" className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="shrink-0">
              <div className="flex h-24 w-24 items-center justify-center rounded-card border border-line bg-stone">
                <span className="t-display text-spruce/70" aria-hidden="true">
                  M
                </span>
              </div>
              <p className="t-mono-caption mt-2 text-muted">{a.marcusPhotoTodo}</p>
            </div>
            <div>
              <h3 className="t-h3 text-spruce">{t.providers.marcus.name}</h3>
              <p className="t-mono mt-1 text-muted">
                {t.providers.marcus.credential}
              </p>
              <p className="t-body mt-4 text-ink/80">{t.providers.marcus.bio}</p>
            </div>
          </Card>

          {/* Medical Director — role only, no fabricated name */}
          <Card surface="parchment" className="flex flex-col gap-6 sm:flex-row sm:items-start">
            <div className="shrink-0">
              <div className="flex h-24 w-24 items-center justify-center rounded-card border border-line bg-stone">
                <span className="t-h2 text-spruce/40" aria-hidden="true">
                  MD
                </span>
              </div>
              <p className="t-mono-caption mt-2 text-muted">
                {a.directorPhotoTodo}
              </p>
            </div>
            <div>
              <span className="t-mono-caption inline-flex w-fit rounded-pill bg-sage px-3 py-1 text-spruce">
                {t.providers.director.label}
              </span>
              <h3 className="t-h3 mt-4 text-spruce">
                {t.providers.director.name}
              </h3>
              <p className="t-body mt-3 text-muted">{t.providers.director.bio}</p>
            </div>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section surface="spruce" aria-labelledby="about-cta-title">
        <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <h2 id="about-cta-title" className="t-h1 text-on-dark text-balance">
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
