import Link from "next/link";
import { MapPin, Check, ArrowRight } from "lucide-react";
import type { Area } from "@/data/areas";
import { SERVICES } from "@/data/services";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { AnimatedSection } from "./AnimatedSection";
import { CTAButtons } from "./CTAButtons";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { FAQAccordion } from "./FAQAccordion";
import { FinalCTA } from "./FinalCTA";
import { Icon } from "./Icon";
import { Breadcrumbs } from "./Breadcrumbs";
import type { FAQ } from "@/data/services";

/** Localized FAQ for an area (referenced in JSON-LD too — see the route). */
export function areaFaqs(area: Area): FAQ[] {
  return [
    {
      q: `Do you really make house calls in ${area.name}?`,
      a: `Yes. A board-certified family nurse practitioner travels to homes throughout ${area.name} and the surrounding ${area.locale}. You get an in-person exam, testing, and treatment at home — usually same-day, with evening and weekend availability.`,
    },
    {
      q: `How fast can someone reach me in ${area.name}?`,
      a: `Most visits in ${area.name} are same-day. We're available Monday–Friday until 10 PM and Saturday until 2 PM, so after-work and evening needs are covered. Call (210) 420-0210 for a visit window.`,
    },
    {
      q: `What can you treat at home in ${area.name}?`,
      a: `We handle sick visits and urgent care, IV hydration, medical weight loss, sclerotherapy, sports & school physicals, and pediatric & family care for ${area.name} residents — all in the comfort of your home.`,
    },
  ];
}

export function AreaDetail({ area }: { area: Area }) {
  const faqs = areaFaqs(area);

  return (
    <>
      <Breadcrumbs
        crumbs={[
          { name: "Home", url: "/" },
          { name: "Areas", url: "/areas" },
          { name: area.name, url: `/areas/${area.slug}` },
        ]}
      />

      <Section className="!pt-8 !pb-12">
        <AnimatedSection className="max-w-3xl">
          <p className="t-eyebrow mb-3 flex items-center gap-2">
            <MapPin className="h-4 w-4" aria-hidden /> {area.name}, TX
          </p>
          <h1 className="t-h1">
            Mobile Doctor &amp; IV Therapy in {area.name}, TX
          </h1>
          <p className="t-lead mt-5">{area.intro}</p>
        </AnimatedSection>
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <CTAButtons size="lg" />
          <AvailabilityBadge />
        </div>
      </Section>

      <Section bg="wash" className="!py-14">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <AnimatedSection className="max-w-2xl">
            <h2 className="t-h2">In-home care, right here in {area.name}</h2>
            <p className="t-lead mt-4 !text-[var(--color-ink)]">{area.body}</p>
            {area.landmarks.length > 0 && (
              <p className="mt-4 text-sm text-[var(--color-muted)]">
                Serving neighborhoods near {area.landmarks.join(", ")}.
              </p>
            )}
          </AnimatedSection>
          <AnimatedSection delay={0.08} className="card-base p-6">
            <h2 className="t-h3 !text-[1.15rem] mb-4">What we offer in {area.name}</h2>
            <ul className="space-y-2.5">
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/services/${s.slug}`}
                    className="group flex items-center gap-3 text-sm text-[var(--color-ink-soft)] hover:text-[var(--color-primary)]"
                  >
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
                      <Icon name={s.icon} className="h-4 w-4" />
                    </span>
                    {s.name}
                    <ArrowRight className="ml-auto h-4 w-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Why neighbors choose us" title={`House calls made for ${area.name}`} />
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {[
            "Board-certified FNP-BC at your door — not just nurses",
            "Same-day & evening visits until 10 PM",
            "Transparent flat pricing, FSA/HSA accepted",
            "Coordinated with your existing primary care provider",
          ].map((point) => (
            <li key={point} className="flex items-start gap-3">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--color-primary)] text-white">
                <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
              </span>
              <span className="text-[var(--color-ink-soft)]">{point}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section bg="wash-2">
        <SectionHeading eyebrow="Questions" title={`${area.name} house-call FAQ`} />
        <div className="mt-10 max-w-3xl">
          <FAQAccordion faqs={faqs} />
        </div>
      </Section>

      <FinalCTA
        title={`Book an at-home visit in ${area.name}.`}
        subtitle={`A board-certified provider can come to your ${area.name} home today. Book online or call (210) 420-0210.`}
      />
    </>
  );
}
