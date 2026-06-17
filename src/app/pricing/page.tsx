import type { Metadata } from "next";
import Link from "next/link";
import { Check, Wallet, ShieldCheck, Receipt } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTA } from "@/components/FinalCTA";
import { CTAButtons } from "@/components/CTAButtons";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { clinicNode, breadcrumbNode, faqNode, graph } from "@/lib/jsonld";
import type { FAQ } from "@/data/services";

const url = `${SITE_URL}/pricing`;

export const metadata: Metadata = {
  title: "Transparent Pricing for At-Home Care in San Antonio",
  description:
    "Flat, transparent pricing for in-home sick visits, IV therapy, weight loss, and more in San Antonio. No facility fees, no surprise bills. FSA/HSA accepted.",
  alternates: { canonical: "/pricing" },
  openGraph: { type: "website", url, title: "Transparent Pricing | Us To You Mobile Health" },
};

const PRICING_FAQS: FAQ[] = [
  {
    q: "How much does a mobile sick visit cost?",
    a: "We use flat, transparent pricing with no facility or surprise fees. The exact visit price is confirmed when you book. Call (210) 420-0210 for current rates — and bring your FSA/HSA card if you have one.",
  },
  {
    q: "Are there hidden fees or travel charges?",
    a: "No. Our pricing is flat and upfront — there are no separate facility fees, and travel within our San Antonio and Bexar County service area is included. You know the cost before we arrive.",
  },
  {
    q: "Do you accept FSA or HSA cards?",
    a: "Yes, for eligible services. Bring your FSA/HSA card when you book and we'll let you know what applies to your visit.",
  },
  {
    q: "Do you take insurance?",
    a: "TODO: confirm insurance / self-pay policy with the client. Many house-call services are self-pay with transparent flat pricing; we can provide a superbill on request if applicable.",
  },
];

const VALUE_PROPS = [
  { icon: Receipt, label: "Flat, upfront pricing" },
  { icon: ShieldCheck, label: "No facility or surprise fees" },
  { icon: Wallet, label: "FSA / HSA accepted" },
  { icon: Check, label: "Travel within service area included" },
];

export default function PricingPage() {
  const jsonLd = graph(
    clinicNode(),
    faqNode(url, PRICING_FAQS),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Pricing", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "Pricing", url: "/pricing" }]} />

      <Section className="!pt-8 !pb-10">
        <SectionHeading
          as="h1"
          eyebrow="Pricing"
          title="Transparent pricing, no surprises"
          lead="We believe you should know the cost before we knock. Flat fees, no facility charges, and FSA/HSA accepted for eligible services. Final prices are confirmed when you book."
        />
        <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-4">
          {VALUE_PROPS.map((v, i) => (
            <AnimatedSection
              as="li"
              key={v.label}
              delay={i * 0.06}
              className="flex items-center gap-3 rounded-[var(--radius-card)] border border-[var(--color-line)] p-4"
            >
              <v.icon className="h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
              <span className="text-sm font-semibold text-[var(--color-ink)]">{v.label}</span>
            </AnimatedSection>
          ))}
        </ul>
        <div className="mt-8">
          <CTAButtons />
        </div>
      </Section>

      {/* Pricing tables per service */}
      <Section className="!pt-0">
        <div className="overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-line)]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">Us To You Mobile Health pricing by service</caption>
            <thead>
              <tr className="bg-[var(--color-wash)] text-sm">
                <th scope="col" className="px-5 py-3.5 font-semibold text-[var(--color-ink)]">Service</th>
                <th scope="col" className="px-5 py-3.5 font-semibold text-[var(--color-ink)]">Price</th>
              </tr>
            </thead>
            <tbody>
              {SERVICES.map((service) => (
                <RowGroup key={service.slug} name={service.name} slug={service.slug} rows={service.pricing} />
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm text-[var(--color-muted)]">
          Prices marked <span className="font-mono">TODO</span> are placeholders for the
          client to confirm before launch. Call{" "}
          <a href="tel:2104200210" className="font-semibold text-[var(--color-primary)]">
            (210) 420-0210
          </a>{" "}
          for current rates.
        </p>
      </Section>

      <Section bg="wash">
        <SectionHeading eyebrow="Pricing questions" title="What patients ask about cost" />
        <div className="mt-10 max-w-3xl">
          <FAQAccordion faqs={PRICING_FAQS} />
        </div>
      </Section>

      <FinalCTA title="Ready when you are." subtitle="Book a visit and we'll confirm your flat price up front — no surprises." />
    </PageShell>
  );
}

function RowGroup({
  name,
  slug,
  rows,
}: {
  name: string;
  slug: string;
  rows: { label: string; price: string; note?: string }[];
}) {
  return (
    <>
      <tr className="border-t-2 border-[var(--color-line)] bg-[var(--color-wash-2)]">
        <td colSpan={2} className="px-5 py-3">
          <Link href={`/services/${slug}`} className="font-semibold text-[var(--color-primary)] hover:underline">
            {name}
          </Link>
        </td>
      </tr>
      {rows.map((row) => (
        <tr key={row.label} className="border-t border-[var(--color-line)]">
          <td className="px-5 py-4 pl-8">
            <span className="text-[var(--color-ink)]">{row.label}</span>
            {row.note && <span className="block text-sm text-[var(--color-muted)]">{row.note}</span>}
          </td>
          <td className="px-5 py-4 font-semibold text-[var(--color-primary)]">{row.price}</td>
        </tr>
      ))}
    </>
  );
}
