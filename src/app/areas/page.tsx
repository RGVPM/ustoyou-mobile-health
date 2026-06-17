import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, ArrowRight } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { JsonLd } from "@/components/JsonLd";
import { AREAS } from "@/data/areas";
import { SITE_URL } from "@/data/site";
import { clinicNode, breadcrumbNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/areas`;

export const metadata: Metadata = {
  title: "Areas We Serve — San Antonio & Bexar County House Calls",
  description:
    "Us To You Mobile Health brings in-home medical care to San Antonio and greater Bexar County — Stone Oak, Alamo Heights, Helotes, Boerne, Schertz, Cibolo, New Braunfels, and more.",
  alternates: { canonical: "/areas" },
  openGraph: { type: "website", url, title: "Areas We Serve | Us To You Mobile Health" },
};

export default function AreasIndex() {
  const jsonLd = graph(
    clinicNode(),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Areas", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "Areas", url: "/areas" }]} />

      <Section className="!pt-8 !pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Service area"
          title="We come to you across greater San Antonio"
          lead="In-home, board-certified care throughout San Antonio and Bexar County. Find your neighborhood below — and if you don't see it, call (210) 420-0210 to check coverage."
        />
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {AREAS.map((area, i) => (
            <AnimatedSection key={area.slug} delay={(i % 3) * 0.06}>
              <Link
                href={`/areas/${area.slug}`}
                className="group card-base flex h-full flex-col p-6 transition-all hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-lift)]"
              >
                <span className="mb-3 inline-flex items-center gap-2 text-[var(--color-primary)]">
                  <MapPin className="h-5 w-5" aria-hidden />
                  <span className="font-semibold text-[var(--color-ink)]">{area.name}, TX</span>
                </span>
                <p className="t-body text-[var(--color-ink-soft)]">{area.intro}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)]">
                  In-home care in {area.name}
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
                </span>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      <FinalCTA />
    </PageShell>
  );
}
