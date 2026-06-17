import { TRUST_BADGES } from "@/data/site";
import { Icon } from "./Icon";
import { AnimatedSection } from "./AnimatedSection";

/** Four headline trust signals: board-certified, pricing, comes to you, FSA/HSA. */
export function TrustRow({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <ul className="grid grid-cols-2 gap-4 md:grid-cols-4">
      {TRUST_BADGES.map((badge, i) => (
        <AnimatedSection
          as="li"
          key={badge.label}
          delay={i * 0.06}
          className={
            "flex items-center gap-3 rounded-[var(--radius-card)] border p-4 " +
            (tone === "dark"
              ? "border-white/15 bg-white/5"
              : "border-[var(--color-line)] bg-[var(--color-surface)]")
          }
        >
          <span
            className={
              "grid h-10 w-10 shrink-0 place-items-center rounded-[var(--radius-sm)] " +
              (tone === "dark"
                ? "bg-white/10 text-[var(--color-on-dark)]"
                : "bg-[var(--color-wash)] text-[var(--color-primary)]")
            }
          >
            <Icon name={badge.icon} className="h-5 w-5" />
          </span>
          <span
            className={
              "text-sm font-semibold " +
              (tone === "dark" ? "text-[var(--color-on-dark)]" : "text-[var(--color-ink)]")
            }
          >
            {badge.label}
          </span>
        </AnimatedSection>
      ))}
    </ul>
  );
}
