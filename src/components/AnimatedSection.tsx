"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { VARIANTS, inViewport, type VariantName } from "@/lib/animations";

type AnimatedSectionProps = Omit<HTMLMotionProps<"div">, "variants"> & {
  /** Which shared variant to animate in with. Defaults to `fadeInUp`. */
  variant?: VariantName;
  children: React.ReactNode;
};

/**
 * Drop-in scroll-reveal wrapper. Animates its children in once, the first time
 * the element enters the viewport (margin -100px → fires a touch early).
 *
 * Use `variant="staggerContainer"` and give children their own
 * `variants={fadeInUp}` + `initial/whileInView` (or nest AnimatedSections) to
 * stagger a group.
 */
export function AnimatedSection({
  variant = "fadeInUp",
  children,
  ...props
}: AnimatedSectionProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={inViewport}
      variants={VARIANTS[variant]}
      {...props}
    >
      {children}
    </motion.div>
  );
}
