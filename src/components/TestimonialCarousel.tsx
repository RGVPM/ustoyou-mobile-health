"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { TESTIMONIALS } from "@/data/testimonials";

export function TestimonialCarousel() {
  const [index, setIndex] = useState(0);
  const reduce = useReducedMotion();
  const count = TESTIMONIALS.length;
  const t = TESTIMONIALS[index];

  const go = (dir: number) => setIndex((i) => (i + dir + count) % count);

  return (
    <div className="relative mx-auto max-w-3xl">
      <Quote
        className="mx-auto mb-6 h-10 w-10 text-[var(--color-primary)] opacity-40"
        aria-hidden
      />
      <div className="min-h-[12rem]">
        <AnimatePresence mode="wait">
          <motion.figure
            key={index}
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="text-center"
          >
            <div className="mb-4 flex justify-center gap-1" aria-label={`${t.rating} out of 5 stars`}>
              {Array.from({ length: t.rating }).map((_, i) => (
                <Star
                  key={i}
                  className="h-5 w-5 fill-[var(--color-cta)] text-[var(--color-cta)]"
                  aria-hidden
                />
              ))}
            </div>
            <blockquote className="t-h3 !font-medium text-[var(--color-ink)]">
              “{t.quote}”
            </blockquote>
            <figcaption className="mt-5 text-sm font-semibold text-[var(--color-ink-soft)]">
              {t.name}
              {t.context && (
                <span className="font-normal text-[var(--color-muted)]"> · {t.context}</span>
              )}
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {count > 1 && (
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            onClick={() => go(-1)}
            aria-label="Previous testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden />
          </button>
          <div className="flex gap-2" role="tablist" aria-label="Testimonials">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                role="tab"
                aria-selected={i === index}
                aria-label={`Testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-2.5 rounded-full transition-all ${
                  i === index
                    ? "w-6 bg-[var(--color-primary)]"
                    : "w-2.5 bg-[var(--color-line)]"
                }`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            aria-label="Next testimonial"
            className="grid h-11 w-11 place-items-center rounded-full border border-[var(--color-line)] text-[var(--color-ink-soft)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden />
          </button>
        </div>
      )}
    </div>
  );
}
