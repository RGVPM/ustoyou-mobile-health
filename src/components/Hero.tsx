"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MapPin, ShieldCheck, Clock, Stethoscope } from "lucide-react";
import { CTAButtons } from "./CTAButtons";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { PROVIDER } from "@/data/site";

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};
const rise = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  const reduce = useReducedMotion();
  const v = reduce ? undefined : rise;

  return (
    <section className="on-dark relative overflow-hidden mesh-teal">
      <div className="ambient-grid absolute inset-0" aria-hidden />
      {/* floating ambient dots */}
      {!reduce &&
        [
          { top: "18%", left: "8%", size: 8, delay: "0s" },
          { top: "62%", left: "14%", size: 5, delay: "2s" },
          { top: "28%", left: "90%", size: 6, delay: "1s" },
          { top: "72%", left: "82%", size: 9, delay: "3s" },
        ].map((d, i) => (
          <span
            key={i}
            className="ambient-dot"
            style={{ top: d.top, left: d.left, width: d.size, height: d.size, animationDelay: d.delay }}
            aria-hidden
          />
        ))}

      <div className="container-page relative grid items-center gap-12 py-20 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={reduce ? undefined : stagger} initial="hidden" animate="show">
          <motion.p
            variants={v}
            className="t-eyebrow !text-[var(--color-on-dark-muted)] flex items-center gap-2"
          >
            <MapPin className="h-4 w-4" aria-hidden /> San Antonio &amp; Greater Bexar County
          </motion.p>
          <motion.h1 variants={v} className="t-display mt-4 !text-[var(--color-on-dark)]">
            Personalized Care From the Comfort of Your Home
          </motion.h1>
          <motion.p
            variants={v}
            className="t-lead mt-5 max-w-xl !text-[var(--color-on-dark-muted)]"
          >
            A board-certified nurse practitioner comes to you for same-day{" "}
            <strong className="font-semibold text-[var(--color-on-dark)]">sick visits</strong>,{" "}
            <strong className="font-semibold text-[var(--color-on-dark)]">IV therapy</strong>, and{" "}
            <strong className="font-semibold text-[var(--color-on-dark)]">medical weight loss</strong>{" "}
            — no waiting room, no exposure, no drive.
          </motion.p>

          <motion.div variants={v} className="mt-7">
            <AvailabilityBadge tone="dark" />
          </motion.div>

          <motion.div variants={v} className="mt-7">
            <CTAButtons size="lg" dark />
          </motion.div>

          <motion.ul
            variants={v}
            className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-[var(--color-on-dark-muted)]"
          >
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" aria-hidden /> Board-certified FNP-BC
            </li>
            <li className="flex items-center gap-2">
              <Clock className="h-4 w-4" aria-hidden /> Evenings until 10 PM
            </li>
          </motion.ul>
        </motion.div>

        {/* Visual: floating concierge "visit card" */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="rounded-[var(--radius-xl)] border border-white/15 bg-white/10 p-6 backdrop-blur-xl">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-on-dark-muted)]">
                Next available
              </span>
              <AvailabilityBadge tone="dark" className="!px-2.5 !py-1 !text-xs" />
            </div>
            <div className="mt-5 flex items-center gap-4 rounded-[var(--radius-card)] bg-white/10 p-4">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--color-cta)] text-[var(--color-ink)]">
                <Stethoscope className="h-6 w-6" aria-hidden />
              </span>
              <div>
                <p className="font-semibold text-[var(--color-on-dark)]">{PROVIDER.name}</p>
                <p className="text-sm text-[var(--color-on-dark-muted)]">{PROVIDER.title}</p>
              </div>
            </div>
            <ul className="mt-5 space-y-2.5">
              {["Sick visit & urgent care", "IV hydration therapy", "GLP-1 weight loss"].map((s) => (
                <li
                  key={s}
                  className="flex items-center justify-between rounded-[var(--radius-sm)] bg-white/5 px-4 py-3 text-sm text-[var(--color-on-dark)]"
                >
                  {s}
                  <span className="text-[var(--color-cta)]">→</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-center text-xs text-[var(--color-on-dark-muted)]">
              Transparent flat pricing · FSA/HSA accepted
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
