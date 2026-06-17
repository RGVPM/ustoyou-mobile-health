import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-[var(--radius-pill)] font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:pointer-events-none min-h-11",
  {
    variants: {
      variant: {
        // Coral CTA — deep-ink text for WCAG AA contrast.
        cta: "bg-[var(--color-cta)] text-[var(--color-ink)] shadow-[var(--shadow-card)] hover:bg-[var(--color-cta-dark)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-lift)]",
        // Teal primary.
        primary:
          "bg-[var(--color-primary)] text-[var(--color-on-dark)] hover:bg-[var(--color-primary-dark)] hover:-translate-y-0.5",
        // Outline for "Call" alongside the coral "Book".
        outline:
          "border border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-ink)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]",
        // Outline tuned for dark surfaces.
        outlineDark:
          "border border-white/30 bg-white/5 text-[var(--color-on-dark)] backdrop-blur hover:bg-white/15 hover:border-white/60",
        ghost: "text-[var(--color-ink)] hover:bg-[var(--color-wash)]",
      },
      size: {
        sm: "px-4 py-2 text-sm",
        md: "px-5 py-2.5 text-[0.95rem]",
        lg: "px-7 py-3.5 text-base",
      },
    },
    defaultVariants: { variant: "cta", size: "md" },
  },
);

type ButtonProps = VariantProps<typeof button> & {
  className?: string;
  children: React.ReactNode;
} & (
    | ({ href: string; external?: boolean } & React.AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>)
  );

export function Button({
  variant,
  size,
  className,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(button({ variant, size }), className);

  if ("href" in props && props.href) {
    const { href, external, ...rest } = props as {
      href: string;
      external?: boolean;
    } & React.AnchorHTMLAttributes<HTMLAnchorElement>;
    // External links (booking widget, tel:, social) → plain anchor.
    if (external || href.startsWith("http") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={classes}
          {...(href.startsWith("http")
            ? { target: "_blank", rel: "noopener noreferrer" }
            : {})}
          {...rest}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      className={classes}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}

export { button as buttonVariants };
