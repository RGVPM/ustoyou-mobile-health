import { STATS } from "@/data/site";
import { Counter } from "./Counter";
import { AnimatedSection } from "./AnimatedSection";

/** Animated stat counters — fire when scrolled into view. */
export function StatsRow() {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
      {STATS.map((stat, i) => (
        <AnimatedSection key={stat.label} delay={i * 0.08} className="text-center">
          <dt className="t-display font-bold !text-[var(--color-primary)]">
            <Counter value={stat.value} suffix={stat.suffix} />
          </dt>
          <dd className="mt-2 text-sm font-medium text-[var(--color-ink-soft)]">
            {stat.label}
          </dd>
        </AnimatedSection>
      ))}
    </dl>
  );
}
