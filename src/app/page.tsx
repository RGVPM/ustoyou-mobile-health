import Link from "next/link";
import {
  Receipt,
  HeartHandshake,
  BadgeCheck,
  Home as HomeIcon,
  ArrowRight,
  PhoneCall,
  ClipboardList,
  Stethoscope,
} from "lucide-react";
import { PageShell } from "@/components/PageShell";
import { Hero } from "@/components/Hero";
import { Section } from "@/components/Section";
import { SectionHeading } from "@/components/SectionHeading";
import { TrustRow } from "@/components/TrustRow";
import { ServiceCard } from "@/components/ServiceCard";
import { StatsRow } from "@/components/StatsRow";
import { Marquee } from "@/components/Marquee";
import { TestimonialCarousel } from "@/components/TestimonialCarousel";
import { FAQAccordion } from "@/components/FAQAccordion";
import { LeadMagnetCapture } from "@/components/LeadMagnetCapture";
import { FinalCTA } from "@/components/FinalCTA";
import { AnimatedSection } from "@/components/AnimatedSection";
import { JsonLd } from "@/components/JsonLd";
import { SERVICES, CONDITIONS_TREATED } from "@/data/services";
import { SERVICE_AREAS, SITE_URL, PROVIDER } from "@/data/site";
import { GLOBAL_FAQS } from "@/data/faqs";
import { clinicNode, websiteNode, faqNode, breadcrumbNode, graph } from "@/lib/jsonld";

const PILLARS = [
  {
    icon: Receipt,
    title: "Transparency",
    body: "Flat, upfront pricing with no facility fees or surprise bills. You know the cost before we arrive.",
  },
  {
    icon: HeartHandshake,
    title: "Continuity of care",
    body: "We coordinate with your existing primary care provider so your health history stays connected.",
  },
  {
    icon: BadgeCheck,
    title: "Professionalism",
    body: "Care from a board-certified FNP-BC — not just nurses — with strict aseptic technique every visit.",
  },
  {
    icon: HomeIcon,
    title: "Convenience",
    body: "We come to you, evenings until 10 PM and Saturdays — care that fits your real schedule.",
  },
];

const STEPS = [
  {
    icon: PhoneCall,
    title: "Consultation",
    body: "Book online or call (210) 420-0210. We review your symptoms and confirm a visit window — often same-day.",
  },
  {
    icon: ClipboardList,
    title: "Custom plan",
    body: "Your board-certified provider examines you at home and builds a treatment plan tailored to you.",
  },
  {
    icon: Stethoscope,
    title: "At-home treatment",
    body: "Get tested, treated, and prescribed on the spot — with follow-up and PCP coordination as needed.",
  },
];

const HOME_FAQS = GLOBAL_FAQS.slice(0, 6);

export default function Home() {
  const jsonLd = graph(
    clinicNode(),
    websiteNode(),
    faqNode(SITE_URL, HOME_FAQS),
    breadcrumbNode(SITE_URL, [{ name: "Home", url: SITE_URL }]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />

      {/* 2 — Hero */}
      <Hero />

      {/* 3 — Trust row */}
      <Section bg="wash-2" className="!py-12">
        <TrustRow />
      </Section>

      {/* GEO entity definition (extractable) */}
      <Section className="!pb-0">
        <AnimatedSection className="max-w-3xl">
          <p className="t-eyebrow mb-3">What is Us To You Mobile Health?</p>
          <p className="t-lead !text-[var(--color-ink)]">
            <strong className="font-semibold">Us To You Mobile Health</strong> is a
            board-certified mobile medical practice serving San Antonio and greater Bexar
            County. We bring in-home care — sick visits and urgent care, IV hydration,
            medical weight loss, sclerotherapy, physicals, and pediatric &amp; family care —
            to your door, led by {PROVIDER.name}.
          </p>
        </AnimatedSection>
      </Section>

      {/* 4 — Why Us bento */}
      <Section id="why-us">
        <SectionHeading
          eyebrow="Why Us To You"
          title="Concierge care, held to a clinical standard"
          lead="The convenience of a house call, the rigor of a board-certified practice."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map((p, i) => (
            <AnimatedSection
              key={p.title}
              delay={i * 0.07}
              className="card-base flex flex-col p-6"
            >
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
                <p.icon className="h-5 w-5" strokeWidth={1.7} aria-hidden />
              </span>
              <h3 className="t-h3 !text-[1.2rem] mb-2">{p.title}</h3>
              <p className="t-body text-[var(--color-ink-soft)]">{p.body}</p>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* 5 — Services grid */}
      <Section id="services" bg="wash">
        <SectionHeading
          eyebrow="Services"
          title="Everything we bring to your living room"
          lead="From a 7 PM flu to a supervised weight-loss program — handled at home."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s, i) => (
            <AnimatedSection key={s.slug} delay={(i % 3) * 0.06}>
              <ServiceCard service={s} />
            </AnimatedSection>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 font-semibold text-[var(--color-primary)] hover:underline"
          >
            View all services <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </Section>

      {/* 6 — Conditions marquee */}
      <Section className="!py-14" containerClassName="!max-w-none !px-0">
        <p className="container-page t-eyebrow mb-6 text-center">Conditions we treat at home</p>
        <Marquee items={CONDITIONS_TREATED} duration={45} />
        <Marquee
          items={[...CONDITIONS_TREATED].reverse()}
          duration={50}
          reverse
          className="mt-3"
        />
      </Section>

      {/* 7 — Stats */}
      <Section bg="wash-2">
        <StatsRow />
      </Section>

      {/* 8 — How it works */}
      <Section id="how-it-works">
        <SectionHeading
          eyebrow="How it works"
          title="Care in three simple steps"
          align="center"
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {STEPS.map((step, i) => (
            <AnimatedSection key={step.title} delay={i * 0.1} className="relative text-center">
              <span className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-[var(--color-primary)] text-white">
                <step.icon className="h-7 w-7" strokeWidth={1.6} aria-hidden />
              </span>
              <span className="t-eyebrow">Step {i + 1}</span>
              <h3 className="t-h3 mt-1">{step.title}</h3>
              <p className="t-body mx-auto mt-2 max-w-xs text-[var(--color-ink-soft)]">
                {step.body}
              </p>
            </AnimatedSection>
          ))}
        </div>
      </Section>

      {/* 9 — Testimonials */}
      <Section bg="wash">
        <SectionHeading
          eyebrow="What patients say"
          title="San Antonio trusts us at the door"
          align="center"
        />
        <div className="mt-12">
          <TestimonialCarousel />
        </div>
      </Section>

      {/* 10 — Coverage area strip */}
      <Section id="service-areas">
        <SectionHeading
          eyebrow="Coverage"
          title="We come to you across greater San Antonio"
          lead="In-home visits throughout Bexar County and the surrounding communities."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {SERVICE_AREAS.map((area) => {
            const slug = area.toLowerCase().replace(/\s+/g, "-");
            const isSA = area === "San Antonio";
            return isSA ? (
              <span
                key={area}
                className="rounded-[var(--radius-pill)] bg-[var(--color-primary)] px-4 py-2 text-sm font-semibold text-white"
              >
                {area}
              </span>
            ) : (
              <Link
                key={area}
                href={`/areas/${slug}`}
                className="rounded-[var(--radius-pill)] border border-[var(--color-line)] px-4 py-2 text-sm font-medium text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                {area}
              </Link>
            );
          })}
        </div>
      </Section>

      {/* 11 — Lead magnet */}
      <Section bg="wash-2">
        <LeadMagnetCapture />
      </Section>

      {/* FAQ (AEO bonus) */}
      <Section id="faq">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading
              eyebrow="Common questions"
              title="Answers, before you ask"
              lead="A few of the questions we hear most."
            />
            <Link
              href="/faqs"
              className="mt-6 inline-flex font-semibold text-[var(--color-primary)] hover:underline"
            >
              See all FAQs →
            </Link>
          </div>
          <FAQAccordion faqs={HOME_FAQS} />
        </div>
      </Section>

      {/* 12 — Final CTA */}
      <FinalCTA />
    </PageShell>
  );
}
