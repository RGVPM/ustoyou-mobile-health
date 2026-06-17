import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { AnimatedSection } from "@/components/AnimatedSection";
import { TrustRow } from "@/components/TrustRow";
import { CTAButtons } from "@/components/CTAButtons";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/site";
import { clinicNode, breadcrumbNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/services`;

export const metadata: Metadata = {
  title: "In-Home Medical Services in San Antonio",
  description:
    "Explore Us To You Mobile Health services in San Antonio: at-home sick visits & urgent care, IV therapy, medical weight loss (GLP-1), sclerotherapy, physicals, and pediatric & family care.",
  alternates: { canonical: "/services" },
  openGraph: { type: "website", url, title: "In-Home Medical Services in San Antonio | Us To You Mobile Health" },
};

export default function ServicesHub() {
  const jsonLd = graph(
    clinicNode(),
    {
      "@type": "ItemList",
      "@id": `${url}#services`,
      itemListElement: SERVICES.map((s, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: s.name,
        url: `${SITE_URL}/services/${s.slug}`,
      })),
    },
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Services", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "Services", url: "/services" }]} />

      <Section className="!pt-8 !pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Services"
          title="Board-certified care, brought to your door"
          lead="One mobile practice for everyday illness, hydration, weight loss, and family care across San Antonio. Every visit is led by a board-certified provider — no waiting room required."
        />
        <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center">
          <CTAButtons size="lg" />
          <AvailabilityBadge />
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <AnimatedSection key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard service={s} />
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <Section bg="wash">
        <SectionHeading eyebrow="Why patients choose us" title="The concierge difference" align="center" />
        <div className="mt-10">
          <TrustRow />
        </div>
      </Section>

      <FinalCTA />
    </PageShell>
  );
}
