"use client";

import { Section } from "./Section";
import { Breadcrumb } from "./Breadcrumb";
import { useLang } from "./LanguageProvider";
import { legalPages, legalUI, type LegalSlug } from "@/lib/pages-content";

export function LegalPage({ slug }: { slug: LegalSlug }) {
  const { lang } = useLang();
  const ui = legalUI[lang];
  const page = legalPages[lang][slug];

  if (!page) return null;

  return (
    <main id="main">
      <section className="border-b border-line">
        <div className="mx-auto w-full max-w-3xl px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
          <Breadcrumb
            items={[
              { label: ui.breadcrumbHome, href: "/" },
              { label: page.h1 },
            ]}
          />
          <h1 className="t-h1 mt-6 text-spruce text-balance">{page.h1}</h1>
          <p className="t-mono-caption mt-4 text-muted">
            {ui.lastUpdated}: {ui.lastUpdatedDisplay}
          </p>

          {/* Prominent draft / pending-review notice */}
          <div className="mt-6 rounded-card border border-line bg-sage p-5 sm:p-6">
            <p className="t-body text-spruce">{ui.placeholderNotice}</p>
          </div>
        </div>
      </section>

      <Section surface="parchment">
        <div className="max-w-3xl">
          <div className="flex flex-col gap-10">
            {page.sections.map((s, i) => (
              <section key={s.heading} aria-labelledby={`legal-${i}`}>
                <h2
                  id={`legal-${i}`}
                  className="t-h3 text-spruce"
                >
                  {s.heading}
                </h2>
                <p className="t-body mt-3 text-muted">{s.body}</p>
              </section>
            ))}
          </div>
        </div>
      </Section>
    </main>
  );
}
