import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/data/services";
import { Icon } from "./Icon";
import { cn } from "@/lib/utils";

/** Animated service card → /services/[slug]. Hover lift + border glow. */
export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className={cn(
        "group card-base relative flex h-full flex-col p-6 transition-all duration-300",
        "hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-lift)]",
      )}
    >
      {service.lead && (
        <span className="absolute right-5 top-5 rounded-[var(--radius-pill)] bg-[var(--color-cta)] px-2.5 py-1 text-xs font-bold text-[var(--color-ink)]">
          Most requested
        </span>
      )}
      <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--color-wash)] text-[var(--color-primary)]">
        <Icon name={service.icon} className="h-6 w-6" />
      </span>
      <h3 className="t-h3 mb-2">{service.name}</h3>
      <p className="t-body text-[var(--color-ink-soft)]">{service.cardSummary}</p>
      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)]">
        Learn more
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden
        />
      </span>
    </Link>
  );
}
