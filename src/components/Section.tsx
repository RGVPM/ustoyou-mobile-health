import { cn } from "@/lib/utils";

/** Standard vertical-rhythm section wrapper with optional background + id. */
export function Section({
  children,
  id,
  bg = "default",
  className,
  containerClassName,
}: {
  children: React.ReactNode;
  id?: string;
  bg?: "default" | "wash" | "wash-2";
  className?: string;
  containerClassName?: string;
}) {
  const bgClass =
    bg === "wash"
      ? "bg-[var(--color-wash)]"
      : bg === "wash-2"
        ? "bg-[var(--color-wash-2)]"
        : "";
  return (
    <section id={id} className={cn("py-16 md:py-24", bgClass, className)}>
      <div className={cn("container-page", containerClassName)}>{children}</div>
    </section>
  );
}
