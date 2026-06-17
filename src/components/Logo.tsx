import Link from "next/link";
import { cn } from "@/lib/utils";

/** Wordmark: a house-with-pulse mark + "Us To You" / "MOBILE HEALTH". */
export function Logo({
  className,
  tone = "light",
}: {
  className?: string;
  tone?: "light" | "dark";
}) {
  return (
    <Link
      href="/"
      aria-label="Us To You Mobile Health — home"
      className={cn("inline-flex items-center gap-2.5", className)}
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-[var(--color-primary)] text-white">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden>
          <path
            d="M3 11.5 12 4l9 7.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M5 10.5V20h14v-9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M8.5 15h2l1-2 1.5 3 1-1.5h1.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "font-[var(--font-display)] text-[1.05rem] font-bold tracking-tight",
            tone === "dark" ? "text-[var(--color-on-dark)]" : "text-[var(--color-ink)]",
          )}
        >
          Us To You
        </span>
        <span
          className={cn(
            "text-[0.62rem] font-semibold uppercase tracking-[0.18em]",
            tone === "dark" ? "text-[var(--color-on-dark-muted)]" : "text-[var(--color-primary)]",
          )}
        >
          Mobile Health
        </span>
      </span>
    </Link>
  );
}
