import Link from "next/link";
import { Check, ArrowRight, ShieldCheck } from "lucide-react";
import type { Service } from "@/data/services";
import { getService } from "@/data/services";
import { Section } from "./Section";
import { SectionHeading } from "./SectionHeading";
import { AnimatedSection } from "./AnimatedSection";
import { CTAButtons } from "./CTAButtons";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { FAQAccordion } from "./FAQAccordion";
import { FinalCTA } from "./FinalCTA";
import { Icon } from "./Icon";
import { Breadcrumbs } from "./Breadcrumbs";
import type { Crumb } from "@/lib/jsonld";

export function ServiceDetail({ service }: { service: Service }) {
  const crumbs: Crumb[] = [
    { name: "Home", url: "/" },
    { name: "Services", url: "/services" },
    { name: service.name, url: `/services/${service.slug}` },
  ];

  return (
    <>
      <Breadcrumbs crumbs={crumbs} />

      {/* Hero */}
      <Section className="!pt-8 !pb-12">
        <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <AnimatedSection>
            <p className="t-eyebrow mb-3 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
                <Icon name={service.icon} className="h-4 w-4" />
              </span>
              In-home service · San Antonio
            </p>
            <h1 className="t-h1">{service.h1}</h1>
            <p className="t-lead mt-5 max-w-2xl">{service.summary}</p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
              <CTAButtons size="lg" />
            </div>
            <div className="mt-5">
              <AvailabilityBadge />
            </div>
          </AnimatedSection>

          {/* What it treats card */}
          <AnimatedSection delay={0.1} className="card-base p-6">
            <h2 className="t-h3 !text-[1.15rem]">What we treat &amp; cover</h2>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {service.treats.map((t) => (
                <li key={t} className="flex items-start gap-2 text-sm text-[var(--color-ink-soft)]">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden />
                  {t}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </Section>

      {/* Definition (extractable) + what's included */}
      <Section bg="wash" className="!py-16">
        <div className="grid gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <p className="t-eyebrow mb-3">The basics</p>
            <p className="t-lead !text-[var(--color-ink)]">{service.definition}</p>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="t-h3 mb-4">What&apos;s included</h2>
            <ul className="space-y-3">
              {service.included.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[var(--color-primary)] text-white">
                    <Check className="h-3 w-3" strokeWidth={3} aria-hidden />
                  </span>
                  <span className="text-[var(--color-ink-soft)]">{item}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </Section>

      {/* How it works */}
      <Section>
        <SectionHeading eyebrow="How it works" title="Simple from booking to better" align="center" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {service.howItWorks.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.1} className="card-base p-6">
              <span className="t-display !text-[2rem] !leading-none font-bold text-[var(--color-line)]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-h3 !text-[1.2rem] mt-2">{step.title}</h3>
              <p className="t-body mt-2 text-[var(--color-ink-soft)]">{step.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Who it's for + trust */}
      <Section bg="wash-2">
        <div className="grid gap-12 lg:grid-cols-2">
          <AnimatedSection>
            <h2 className="t-h2">Who it&apos;s for</h2>
            <ul className="mt-6 space-y-3">
              {service.whoFor.map((w) => (
                <li key={w} className="flex items-start gap-3">
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-[var(--color-primary)]" aria-hidden />
                  <span className="text-[var(--color-ink-soft)]">{w}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="t-h2">Why trust us</h2>
            <ul className="mt-6 space-y-3">
              {service.trust.map((tr) => (
                <li key={tr} className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
                  <span className="text-[var(--color-ink-soft)]">{tr}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </Section>

      {/* Pricing snapshot */}
      <Section>
        <SectionHeading
          eyebrow="Transparent pricing"
          title="No facility fees. No surprises."
          lead="Flat pricing confirmed when you book. FSA/HSA accepted for eligible services."
        />
        <AnimatedSection className="mt-10 overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{service.name} pricing</caption>
            <thead>
              <tr className="bg-[var(--color-wash)] text-sm">
                <th scope="col" className="px-5 py-3.5 font-semibold text-[var(--color-ink)]">Service</th>
                <th scope="col" className="px-5 py-3.5 font-semibold text-[var(--color-ink)]">Price</th>
              </tr>
            </thead>
            <tbody>
              {service.pricing.map((row) => (
                <tr key={row.label} className="border-t border-[var(--color-line)]">
                  <td className="px-5 py-4">
                    <span className="font-medium text-[var(--color-ink)]">{row.label}</span>
                    {row.note && (
                      <span className="block text-sm text-[var(--color-muted)]">{row.note}</span>
                    )}
                  </td>
                  <td className="px-5 py-4 font-semibold text-[var(--color-primary)]">{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </AnimatedSection>
        <div className="mt-8">
          <CTAButtons />
        </div>
      </Section>

      {/* Related services */}
      <Section bg="wash">
        <SectionHeading eyebrow="Explore more" title="Related services" />
        <div className="mt-10 grid gap-5 sm:grid-cols-3">
          {service.related.map((slug) => {
            const r = getService(slug);
            if (!r) return null;
            return (
              <Link
                key={slug}
                href={`/services/${slug}`}
                className="group card-base flex items-center gap-4 p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--color-primary)]"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
                  <Icon name={r.icon} className="h-5 w-5" />
                </span>
                <span className="font-semibold text-[var(--color-ink)]">{r.name}</span>
                <ArrowRight className="ml-auto h-4 w-4 text-[var(--color-primary)] transition-transform group-hover:translate-x-1" aria-hidden />
              </Link>
            );
          })}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading eyebrow="Questions" title={`${service.name} FAQ`} />
        <div className="mt-10 max-w-3xl">
          <FAQAccordion faqs={service.faq} />
        </div>
      </Section>

      <FinalCTA />
    </>
  );
}
