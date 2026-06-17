import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";

export function SectionHeading({
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
  as: Title = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
  as?: "h1" | "h2";
}) {
  return (
    <AnimatedSection
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <p className="t-eyebrow mb-3">{eyebrow}</p>}
      <Title className={cn("t-h2", tone === "dark" && "!text-[var(--color-on-dark)]")}>
        {title}
      </Title>
      {lead && (
        <p
          className={cn(
            "t-lead mt-4",
            tone === "dark" && "!text-[var(--color-on-dark-muted)]",
          )}
        >
          {lead}
        </p>
      )}
    </AnimatedSection>
  );
}
