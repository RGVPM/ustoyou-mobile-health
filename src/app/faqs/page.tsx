import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQAccordion } from "@/components/FAQAccordion";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { GLOBAL_FAQS } from "@/data/faqs";
import { SITE_URL } from "@/data/site";
import { clinicNode, breadcrumbNode, faqNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/faqs`;

export const metadata: Metadata = {
  title: "Mobile Doctor FAQ — San Antonio House Calls",
  description:
    "Answers about Us To You Mobile Health: how house calls work in San Antonio, what we treat, cost, FSA/HSA, weight loss medication, treating children, and when to choose the ER.",
  alternates: { canonical: "/faqs" },
  openGraph: { type: "website", url, title: "Frequently Asked Questions | Us To You Mobile Health" },
};

export default function FaqsPage() {
  const jsonLd = graph(
    clinicNode(),
    faqNode(url, GLOBAL_FAQS),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "FAQs", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "FAQs", url: "/faqs" }]} />

      <Section className="!pt-8 !pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Frequently asked questions"
          title="Everything you want to know about house calls"
          lead="Us To You Mobile Health brings board-certified, in-home medical care to San Antonio and greater Bexar County. Here are the questions patients ask most."
        />
      </Section>

      <Section className="!pt-0">
        <div className="mx-auto max-w-3xl">
          <FAQAccordion faqs={GLOBAL_FAQS} />
        </div>
      </Section>

      <FinalCTA title="Still have questions?" subtitle="Call (210) 420-0210 to talk with our team, or book a visit online in under two minutes." />
    </PageShell>
  );
}
