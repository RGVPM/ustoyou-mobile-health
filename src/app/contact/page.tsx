import type { Metadata } from "next";
import { Phone, Clock, MapPin, CalendarCheck } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { AvailabilityBadge } from "@/components/AvailabilityBadge";
import { Button } from "@/components/ui/Button";
import { JsonLd } from "@/components/JsonLd";
import {
  SITE_URL,
  NAP,
  HOURS,
  SERVICE_AREAS,
  SOCIAL_LINKS,
  BOOKING_URL,
} from "@/data/site";
import { clinicNode, breadcrumbNode, graph } from "@/lib/jsonld";

const url = `${SITE_URL}/contact`;

export const metadata: Metadata = {
  title: "Book an At-Home Visit in San Antonio — Contact",
  description:
    "Book a board-certified in-home visit with Us To You Mobile Health, or call (210) 420-0210. Serving San Antonio & greater Bexar County, evenings until 10 PM.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url, title: "Contact & Booking | Us To You Mobile Health" },
};

function fmt(t: string) {
  const [h] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour} ${period}`;
}

export default function ContactPage() {
  const jsonLd = graph(
    clinicNode(),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Contact", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "Contact", url: "/contact" }]} />

      <Section className="!pt-8 !pb-12">
        <SectionHeading
          as="h1"
          eyebrow="Book a visit"
          title="Get care at home — today"
          lead="Request an appointment below, or call and speak with a real person. We serve San Antonio and greater Bexar County with evening and weekend availability."
        />
        <div className="mt-6">
          <AvailabilityBadge />
        </div>
      </Section>

      <Section className="!pt-0">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          {/* Booking widget */}
          <AnimatedSection className="card-base overflow-hidden p-0">
            <div className="border-b border-[var(--color-line)] bg-[var(--color-wash)] px-6 py-4">
              <h2 className="t-h3 !text-[1.15rem] flex items-center gap-2">
                <CalendarCheck className="h-5 w-5 text-[var(--color-primary)]" aria-hidden />
                Request your appointment
              </h2>
            </div>
            {/* Aesthetic Record booking widget */}
            <iframe
              src={BOOKING_URL}
              title="Book an appointment with Us To You Mobile Health"
              className="h-[760px] w-full border-0"
              loading="lazy"
            />
            <div className="border-t border-[var(--color-line)] px-6 py-4 text-center text-sm text-[var(--color-muted)]">
              Trouble loading the form?{" "}
              <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-[var(--color-primary)]">
                Open it in a new tab
              </a>
              .
            </div>
          </AnimatedSection>

          {/* Contact details */}
          <AnimatedSection delay={0.1} className="space-y-6">
            <div className="card-base p-6">
              <h2 className="t-h3 !text-[1.15rem] mb-4">Prefer to call?</h2>
              <Button href={NAP.phoneHref} variant="cta" size="lg" className="w-full">
                <Phone className="h-5 w-5" strokeWidth={2} aria-hidden />
                {NAP.phoneDisplay}
              </Button>
              <p className="mt-3 text-sm text-[var(--color-muted)]">
                Talk to our team about symptoms, availability, and pricing.
              </p>
            </div>

            <div className="card-base p-6">
              <h2 className="t-h3 !text-[1.15rem] mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-[var(--color-primary)]" aria-hidden /> Hours
              </h2>
              <dl className="space-y-1.5 text-sm">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between gap-4">
                    <dt className="text-[var(--color-ink-soft)]">{h.day}</dt>
                    <dd className="font-medium text-[var(--color-ink)]">
                      {h.closed ? "Closed" : `${fmt(h.opens!)} – ${fmt(h.closes!)}`}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="card-base p-6">
              <h2 className="t-h3 !text-[1.15rem] mb-3 flex items-center gap-2">
                <MapPin className="h-5 w-5 text-[var(--color-primary)]" aria-hidden /> Service area
              </h2>
              <p className="text-sm text-[var(--color-ink-soft)]">
                {SERVICE_AREAS.join(", ")} — and surrounding Bexar County.
              </p>
              <div className="mt-4 flex gap-3">
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.key}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    {s.label}
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </Section>
    </PageShell>
  );
}
