import type { Metadata } from "next";
import { Stethoscope, HeartHandshake, ShieldCheck, MapPin, Clock } from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { AnimatedSection } from "@/components/AnimatedSection";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FinalCTA } from "@/components/FinalCTA";
import { CTAButtons } from "@/components/CTAButtons";
import { JsonLd } from "@/components/JsonLd";
import { SITE_URL, PROVIDER, NAP, HOURS_SUMMARY, SERVICE_AREAS } from "@/data/site";
import { clinicNode, breadcrumbNode, graph, CLINIC_ID } from "@/lib/jsonld";

const url = `${SITE_URL}/about`;

export const metadata: Metadata = {
  title: "About Us — San Antonio's Board-Certified Mobile Practice",
  description:
    "Us To You Mobile Health is a locally owned mobile medical practice bringing board-certified, in-home care to San Antonio. Meet our provider and our approach to concierge care.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url, title: "About Us To You Mobile Health — San Antonio" },
};

const VALUES = [
  {
    icon: ShieldCheck,
    title: "Board-certified, always",
    body: "Every visit is delivered by a board-certified FNP-BC — not just nurses or medics — with strict aseptic technique.",
  },
  {
    icon: HeartHandshake,
    title: "Continuity of care",
    body: "We coordinate with your existing primary care provider so your treatment fits the bigger picture of your health.",
  },
  {
    icon: Stethoscope,
    title: "Unhurried, personal",
    body: "Care happens in your home, on your time, with room to ask questions — the opposite of a rushed clinic visit.",
  },
];

export default function AboutPage() {
  const providerNode = {
    "@type": "Person",
    "@id": `${SITE_URL}/#provider`,
    name: PROVIDER.name,
    jobTitle: PROVIDER.title,
    worksFor: { "@id": CLINIC_ID },
  };

  const jsonLd = graph(
    clinicNode(),
    providerNode,
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "About", url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <Breadcrumbs crumbs={[{ name: "Home", url: "/" }, { name: "About", url: "/about" }]} />

      <Section className="!pt-8 !pb-12">
        <SectionHeading
          as="h1"
          eyebrow="About us"
          title="Real medicine, brought to your door"
          lead="Us To You Mobile Health is a locally owned mobile medical practice serving San Antonio and greater Bexar County. We bring board-certified, in-home care to your family — combining the convenience of a house call with the rigor of a real clinical practice."
        />
        <div className="mt-7">
          <CTAButtons />
        </div>
      </Section>

      {/* Entity definition (GEO) */}
      <Section bg="wash" className="!py-16">
        <AnimatedSection className="max-w-3xl">
          <p className="t-eyebrow mb-3">What is Us To You Mobile Health?</p>
          <p className="t-lead !text-[var(--color-ink)]">
            <strong className="font-semibold">Us To You Mobile Health</strong> is a board-certified
            mobile medical practice in San Antonio, TX. We provide in-home care — sick visits and
            urgent care, IV hydration therapy, medical weight loss (GLP-1/GIP), sclerotherapy,
            sports &amp; school physicals, and pediatric &amp; family care — across San Antonio and
            greater Bexar County. Care is led by {PROVIDER.name}, a {PROVIDER.title.toLowerCase()}.
          </p>
        </AnimatedSection>
      </Section>

      {/* Provider */}
      <Section>
        <div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <AnimatedSection className="card-base p-8">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-[var(--color-primary)] text-white">
              <Stethoscope className="h-8 w-8" strokeWidth={1.5} aria-hidden />
            </span>
            <h2 className="t-h2 mt-5">{PROVIDER.name}</h2>
            <p className="mt-1 font-semibold text-[var(--color-primary)]">{PROVIDER.title}</p>
            <p className="mt-4 text-[var(--color-ink-soft)]">
              {PROVIDER.scope} · Board-certified
            </p>
            {/* TODO: add provider photo + full bio once supplied by the client. */}
            <p className="mt-4 text-sm text-[var(--color-muted)]">
              TODO: add a provider headshot and a fuller biography (training, years of
              experience, areas of focus) once supplied.
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.08}>
            <h2 className="t-h2">Care you&apos;d want for your own family</h2>
            <p className="t-lead mt-4">
              We started Us To You Mobile Health because getting care shouldn&apos;t mean a
              waiting room full of sick people, a two-hour ER wait, or rearranging your whole
              day. A board-certified provider comes to you — for everything from a 7 PM fever to
              a supervised weight-loss program.
            </p>
            <p className="mt-4 text-[var(--color-ink-soft)]">
              We keep pricing transparent, technique strict, and visits unhurried. And because
              we coordinate with your existing primary care provider, the care you get at home
              stays connected to the rest of your health.
            </p>
          </AnimatedSection>
        </div>
      </Section>

      {/* Values */}
      <Section bg="wash-2">
        <SectionHeading eyebrow="What we stand for" title="Our approach" align="center" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {VALUES.map((v, i) => (
            <AnimatedSection key={v.title} delay={i * 0.08} className="card-base p-6">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
                <v.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <h3 className="t-h3 !text-[1.2rem] mb-2">{v.title}</h3>
              <p className="t-body text-[var(--color-ink-soft)]">{v.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* Facts strip */}
      <Section>
        <div className="grid gap-6 sm:grid-cols-3">
          <AnimatedSection className="flex items-start gap-3">
            <MapPin className="mt-1 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
            <div>
              <p className="font-semibold text-[var(--color-ink)]">Where we serve</p>
              <p className="text-sm text-[var(--color-ink-soft)]">
                {NAP.addressLocality}, {NAP.addressRegion} &amp; greater Bexar County
              </p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.06} className="flex items-start gap-3">
            <Clock className="mt-1 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
            <div>
              <p className="font-semibold text-[var(--color-ink)]">Hours</p>
              <p className="text-sm text-[var(--color-ink-soft)]">{HOURS_SUMMARY}</p>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={0.12} className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-5 w-5 shrink-0 text-[var(--color-primary)]" aria-hidden />
            <div>
              <p className="font-semibold text-[var(--color-ink)]">Communities</p>
              <p className="text-sm text-[var(--color-ink-soft)]">
                {SERVICE_AREAS.filter((a) => a !== "San Antonio").slice(0, 6).join(", ")} &amp; more
              </p>
            </div>
          </AnimatedSection>
        </div>
      </Section>

      <FinalCTA />
    </PageShell>
  );
}
