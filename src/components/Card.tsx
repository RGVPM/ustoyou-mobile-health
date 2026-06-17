import type { AnchorHTMLAttributes, HTMLAttributes } from "react";

/**
 * Flat card — no shadow. Boundary is a hairline rule + surface contrast.
 * `as="a"` makes the whole card a link with a subtle hover lift via border/bg.
 */
type CommonProps = {
  surface?: "parchment" | "stone";
  className?: string;
  children: React.ReactNode;
};

const surfaceClass = {
  parchment: "bg-parchment",
  stone: "bg-stone",
} as const;

const baseClass =
  "rounded-card border border-line p-6 sm:p-7 transition-colors duration-200";

export function Card({
  surface = "parchment",
  className = "",
  children,
  ...props
}: CommonProps & HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={`${baseClass} ${surfaceClass[surface]} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

export function LinkCard({
  surface = "parchment",
  className = "",
  children,
  ...props
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={`group block ${baseClass} ${surfaceClass[surface]} hover:border-azure hover:bg-stone focus-visible:border-azure ${className}`}
      {...props}
    >
      {children}
    </a>
  );
}
