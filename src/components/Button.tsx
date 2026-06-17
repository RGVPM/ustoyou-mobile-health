import type { AnchorHTMLAttributes } from "react";
import { ArrowRightIcon } from "./icons";

/**
 * Pill-shaped button. Flat, unshadowed — boundaries come from fill and
 * hairline rules. Rendered as an anchor (this pass has no form actions yet).
 *
 * Variants (DESIGN.md: azure = primary CTA fill, white label):
 *  - solid : filled azure, white label (primary CTA)
 *  - ghost : parchment surface, hairline border (secondary)
 *  - quiet : azure text link (tertiary / inline)
 *  - onDark: azure fill for use on navy sections (primary CTA on dark)
 */
type Variant = "solid" | "ghost" | "quiet" | "onDark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-pill font-medium tracking-[-0.01em] transition-colors duration-200 select-none";

// Labels are ≥16px so white-on-azure meets AA (DESIGN.md).
const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-base",
};

const variants: Record<Variant, string> = {
  solid:
    "bg-azure text-white hover:bg-[#1b59d6] border border-azure",
  ghost:
    "bg-parchment text-navy border border-line hover:border-azure hover:text-azure",
  quiet:
    "text-azure px-1 hover:opacity-70 underline-offset-4 decoration-azure/40 hover:underline",
  onDark:
    "bg-azure text-white hover:bg-[#1b59d6] border border-azure",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  withArrow?: boolean;
};

export function Button({
  variant = "solid",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...props
}: Props) {
  return (
    <a
      className={`${base} ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {withArrow && <ArrowRightIcon width={18} height={18} aria-hidden="true" />}
    </a>
  );
}
