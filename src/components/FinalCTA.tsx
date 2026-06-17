import { CTAButtons } from "./CTAButtons";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { AnimatedSection } from "./AnimatedSection";

/** Dark CTA band reused on the home page and service pages. */
export function FinalCTA({
  title = "Feel better without leaving home.",
  subtitle = "Book a board-certified provider for a same-day visit across San Antonio — or call and talk to a real person now.",
}: {
  title?: string;
  subtitle?: string;
}) {
  return (
    <section className="on-dark relative overflow-hidden mesh-teal">
      <div className="ambient-grid absolute inset-0" aria-hidden />
      <div className="container-page relative py-20 text-center md:py-28">
        <AnimatedSection className="mx-auto max-w-2xl">
          <AvailabilityBadge tone="dark" className="mb-6" />
          <h2 className="t-h1 !text-[var(--color-on-dark)]">{title}</h2>
          <p className="t-lead mx-auto mt-4 max-w-xl !text-[var(--color-on-dark-muted)]">
            {subtitle}
          </p>
          <div className="mt-8 flex justify-center">
            <CTAButtons size="lg" dark />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
