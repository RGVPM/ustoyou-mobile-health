"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView } from "framer-motion";
import { counterProps } from "@/lib/animations";

type CounterProps = {
  /** Target value to count up to. */
  to: number;
  /** Text shown before the number (e.g. nothing) — rarely used. */
  prefix?: string;
  /** Text shown after the number (e.g. "+", " zip codes"). */
  suffix?: string;
  className?: string;
};

/**
 * Counts from 0 → `to` once the element scrolls into view. Honors
 * prefers-reduced-motion by snapping straight to the final value.
 */
export function Counter({ to, prefix = "", suffix = "", className }: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: counterProps.viewport.margin });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;

    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Reduced-motion: jump straight to the value (duration 0) — still routed
    // through `animate`'s async onUpdate so we never setState inside the effect.
    const controls = animate(0, to, {
      duration: reduce ? 0 : counterProps.duration,
      ease: counterProps.ease,
      onUpdate: (latest) => setValue(latest),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {Math.round(value)}
      {suffix}
    </span>
  );
}
