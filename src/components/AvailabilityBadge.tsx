import { cn } from "@/lib/utils";

/** "Available today · Evenings until 10 PM" trust badge shown near CTAs. */
export function AvailabilityBadge({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-[var(--radius-pill)] px-3.5 py-1.5 text-sm font-medium",
        tone === "light"
          ? "bg-[var(--color-success-bg)] text-[var(--color-success-text)]"
          : "bg-white/10 text-[var(--color-on-dark)]",
        className,
      )}
    >
      <span className="relative flex h-2.5 w-2.5" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--color-success)] opacity-60" />
        <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--color-success)]" />
      </span>
      Available today · Evenings until 10&nbsp;PM
    </span>
  );
}
