/**
 * Section primitive — generous vertical rhythm on an 8px scale, centered
 * max-width container. Surface tones map to the design-system surface levels.
 */
type Surface = "parchment" | "stone" | "spruce" | "sage";

const surfaces: Record<Surface, string> = {
  parchment: "bg-parchment text-ink",
  stone: "bg-stone text-ink",
  spruce: "bg-spruce text-on-dark on-spruce",
  sage: "bg-sage text-spruce",
};

export function Section({
  id,
  surface = "parchment",
  className = "",
  containerClassName = "",
  children,
  bordered = false,
  "aria-labelledby": ariaLabelledby,
}: {
  id?: string;
  surface?: Surface;
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
  bordered?: boolean;
  "aria-labelledby"?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={ariaLabelledby}
      className={`${surfaces[surface]} ${
        bordered ? "border-t border-line" : ""
      } py-16 sm:py-20 lg:py-28 ${className}`}
    >
      <div
        className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${containerClassName}`}
      >
        {children}
      </div>
    </section>
  );
}

/**
 * Section eyebrow — small monospace label, the only place the mono companion
 * appears in headers (clinical/annotation spirit).
 */
export function Eyebrow({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={`t-mono-caption text-muted ${className}`}>
      <span aria-hidden="true" className="mr-2">
        —
      </span>
      {children}
    </p>
  );
}
