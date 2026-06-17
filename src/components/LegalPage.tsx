import { PageShell } from "./PageShell";
import { Section } from "./Section";
import { Breadcrumbs } from "./Breadcrumbs";

export type LegalSection = { heading: string; body: string[] };

/** Shared layout for privacy/terms. Content is template copy with TODO markers. */
export function LegalPage({
  title,
  label,
  href,
  intro,
  sections,
  updated,
}: {
  title: string;
  label: string;
  href: string;
  intro: string;
  sections: LegalSection[];
  updated: string;
}) {
  return (
    <PageShell>
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: label, url: href }]} />
      <Section className="!pt-8">
        <article className="mx-auto max-w-3xl">
          <h1 className="t-h1">{title}</h1>
          <p className="mt-2 text-sm text-[var(--color-muted)]">Last updated: {updated}</p>
          <p className="t-lead mt-6">{intro}</p>
          <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-[var(--color-line)] bg-[var(--color-wash-2)] p-4 text-sm text-[var(--color-muted)]">
            TODO: this is template language. Have the client&apos;s attorney review and finalize
            before launch (entity name, governing law, HIPAA/Notice of Privacy Practices, data
            practices, and contact details).
          </div>
          <div className="mt-8 space-y-8">
            {sections.map((s) => (
              <section key={s.heading}>
                <h2 className="t-h3 !text-[1.3rem]">{s.heading}</h2>
                {s.body.map((p, i) => (
                  <p key={i} className="mt-3 text-[var(--color-ink-soft)]">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </Section>
    </PageShell>
  );
}
