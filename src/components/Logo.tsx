import { NAP } from "@/lib/site";

/**
 * Original wordmark + mark. The mark is a home outline enclosing a clinical
 * plus — house calls + medicine. Inherits currentColor so it works on both
 * parchment and spruce surfaces.
 */
export function Logo({
  className = "",
  withWordmark = true,
}: {
  className?: string;
  withWordmark?: boolean;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 ${className}`}
      aria-label={NAP.name}
    >
      <svg
        viewBox="0 0 36 36"
        width={32}
        height={32}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        focusable="false"
        className="shrink-0"
      >
        <rect x="2.5" y="2.5" width="31" height="31" rx="9" />
        <path d="M10 18.5 18 12l8 6.5" />
        <path d="M11.5 17.5V26h13v-8.5" />
        <path d="M18 19.5v3.5M16.25 21.25h3.5" />
      </svg>
      {withWordmark && (
        <span className="flex flex-col leading-none">
          <span
            className="text-[1.0625rem] font-medium tracking-[-0.02em]"
            style={{ letterSpacing: "-0.02em" }}
          >
            Us To You
          </span>
          <span className="t-mono-caption text-muted mt-0.5">
            Mobile Health
          </span>
        </span>
      )}
    </span>
  );
}
