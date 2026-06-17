import { cn } from "@/lib/utils";

/**
 * CSS-only seamless marquee. Renders the items twice and translates -50% so the
 * loop is continuous. Pauses on hover; halted under prefers-reduced-motion
 * (handled globally in globals.css).
 */
export function Marquee({
  items,
  duration = 40,
  className,
  itemClassName,
  reverse = false,
}: {
  items: React.ReactNode[];
  duration?: number;
  className?: string;
  itemClassName?: string;
  reverse?: boolean;
}) {
  const row = (key: string) =>
    items.map((item, i) => (
      <span
        key={`${key}-${i}`}
        className={cn(
          "mx-2 inline-flex items-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-line)] bg-[var(--color-surface)] px-5 py-2.5 text-[0.95rem] font-medium text-[var(--color-ink-soft)]",
          itemClassName,
        )}
      >
        {item}
      </span>
    ));

  return (
    <div
      className={cn("group relative flex overflow-hidden", className)}
      aria-hidden
    >
      <div
        className="marquee-track py-1"
        style={
          {
            "--marquee-duration": `${duration}s`,
            animationDirection: reverse ? "reverse" : "normal",
          } as React.CSSProperties
        }
      >
        {row("a")}
        {row("b")}
      </div>
    </div>
  );
}
