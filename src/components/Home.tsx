"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Section, Eyebrow } from "./Section";
import { Button } from "./Button";
import { Card, LinkCard } from "./Card";
import { AnimatedSection } from "./AnimatedSection";
import { Counter } from "./Counter";
import { useLang } from "./LanguageProvider";
import {
  ArrowRightIcon,
  CheckIcon,
  PhoneIcon,
  CalendarIcon,
  InstagramIcon,
  SERVICE_ICONS,
} from "./icons";
import { SERVICES, SERVICE_AREAS, NAP, SOCIAL_LINKS } from "@/lib/site";
import {
  fadeInUp,
  fadeInLeft,
  scaleIn,
  staggerContainer,
  wordReveal,
  inViewport,
} from "@/lib/animations";

// Emoji glyphs paired (by order) with hero.badges in content.ts.
const BADGE_GLYPHS = ["🏅", "🌐", "🏠", "⭐"];

// Static dot positions — fixed (not random) so SSR and client markup match.
// [left\%, top%, size px, animation-delay s]
const HERO_DOTS: [number, number, number, number][] = [
  [12, 26, 6, 0],
  [22, 70, 4, 1.4],
  [38, 16, 5, 2.6],
  [54, 58, 4, 0.8],
  [68, 30, 7, 1.9],
  [80, 64, 5, 3.1],
  [88, 22, 4, 2.2],
  [46, 84, 6, 1.1],
];

function XIcon({ width = 18, height = 18 }: { width?: number; height?: number }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={width}
      height={height}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

export function Home() {
  const { t } = useLang();
  const heroRef = useRef<HTMLElement>(null);

  // Parallax fade: hero content drifts up and dissolves as you scroll past it.
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 90]);

  const headlineWords = t.hero.h1.split(" ");

  return (
    <main id="main">
      {/* ============================ Hero ============================ */}
      <section
        ref={heroRef}
        className="relative isolate overflow-hidden bg-deepnavy text-on-dark"
      >
        {/* Ambient background layers (CSS-only motion) */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 ambient-aurora" />
          <div className="absolute inset-0 ambient-grid" />
          {HERO_DOTS.map(([left, top, size, delay], i) => (
            <span
              key={i}
              className="ambient-dot"
              style={{
                left: `${left}%`,
                top: `${top}%`,
                width: size,
                height: size,
                animationDelay: `${delay}s`,
              }}
            />
          ))}
          {/* Bottom fade so the hero settles into the page */}
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-b from-transparent to-deepnavy" />
        </div>

        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:py-32"
        >
          <div>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="t-mono-caption inline-flex items-center gap-2 rounded-pill border border-white/15 bg-white/5 px-3.5 py-1.5 text-teal-soft"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-pill bg-teal" />
              {t.hero.eyebrow}
            </motion.p>

            {/* Word-by-word staggered headline */}
            <motion.h1
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="t-display mt-6 max-w-2xl text-balance text-white"
            >
              {headlineWords.map((word, i) => (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span variants={wordReveal} className="inline-block">
                    {word}
                    {i < headlineWords.length - 1 ? " " : ""}
                  </motion.span>
                </span>
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="t-lead mt-6 max-w-xl text-on-dark/75"
            >
              {t.hero.sub}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.65 }}
              className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
            >
              <Button href={NAP.bookingUrl} size="lg" withArrow>
                {t.hero.ctaPrimary}
              </Button>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-pill border border-white/25 px-7 py-3.5 text-base font-medium text-on-dark transition-colors hover:border-teal hover:text-teal-soft"
              >
                {t.hero.ctaSecondary}
              </a>
            </motion.div>

            {/* Animated trust badge row */}
            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              animate="visible"
              className="mt-10 flex flex-wrap gap-x-5 gap-y-3"
            >
              {t.hero.badges.map((badge, i) => (
                <motion.li
                  key={badge}
                  variants={fadeInUp}
                  className="t-mono-caption inline-flex items-center gap-2 text-on-dark/70"
                >
                  <span aria-hidden="true" className="text-sm">
                    {BADGE_GLYPHS[i] ?? "•"}
                  </span>
                  {badge}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          {/* Premium glass placeholder until a real in-home photo is shot */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="relative mx-auto flex aspect-[5/6] w-full max-w-md items-center justify-center overflow-hidden rounded-lg border border-white/12 bg-white/[0.04] backdrop-blur-sm lg:max-w-none"
          >
            <div className="px-6 text-center">
              <p className="t-mono-caption text-teal-soft">{`{{TODO: photo}}`}</p>
              <p className="t-body mt-3 max-w-xs text-on-dark/70">
                {t.hero.photoNote}
              </p>
            </div>
            {/* Floating credential chip */}
            <div className="absolute bottom-5 left-5 rounded-pill border border-white/15 bg-deepnavy/70 px-4 py-2 backdrop-blur">
              <span className="t-mono-caption text-on-dark/85">
                FNP-BC · {NAP.addressLocality}
              </span>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ============================ Stats bar ============================ */}
      <section className="border-y border-white/10 bg-deepnavy-2 text-on-dark">
        <motion.dl
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-6 gap-y-10 px-5 py-14 sm:px-8 lg:grid-cols-4 lg:py-16"
        >
          {t.stats.items.map((stat) => (
            <motion.div key={stat.label} variants={fadeInUp} className="text-center sm:text-left">
              <dt className="t-display text-white">
                <Counter to={stat.value} suffix={stat.suffix} />
              </dt>
              <dd className="t-body mt-2 text-on-dark/70">{stat.label}</dd>
            </motion.div>
          ))}
        </motion.dl>
      </section>

      {/* ============= One practice vs. one product (positioning) ============= */}
      <Section surface="parchment" aria-labelledby="compare-title">
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.compare.eyebrow}</Eyebrow>
          <h2 id="compare-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.compare.title}
          </h2>
          <p className="t-lead mt-4 text-muted">{t.compare.intro}</p>
        </AnimatedSection>

        <div className="mt-12 overflow-hidden rounded-card border border-line">
          {/* Column headers */}
          <div className="grid grid-cols-1 sm:grid-cols-2">
            <div className="flex items-center gap-2 border-b border-line bg-spruce px-6 py-4 text-on-dark">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-pill bg-teal/20 text-teal-soft">
                <CheckIcon width={15} height={15} />
              </span>
              <span className="t-h3 text-[1.125rem]">{t.compare.usHeading}</span>
            </div>
            <div className="flex items-center gap-2 border-b border-line bg-stone px-6 py-4 text-muted">
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-pill bg-panel/60 text-muted">
                <XIcon width={14} height={14} />
              </span>
              <span className="t-h3 text-[1.125rem]">{t.compare.themHeading}</span>
            </div>
          </div>

          {/* Rows, revealed one by one */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={inViewport}
            className="divide-y divide-line"
          >
            {t.compare.rows.map((row) => (
              <motion.div
                key={row.us}
                variants={fadeInUp}
                className="grid grid-cols-1 sm:grid-cols-2"
              >
                <div className="flex items-start gap-3 bg-sky/40 px-6 py-5">
                  <CheckIcon
                    width={20}
                    height={20}
                    className="mt-0.5 shrink-0 text-azure"
                  />
                  <span className="t-body font-medium text-spruce">{row.us}</span>
                </div>
                <div className="flex items-start gap-3 px-6 py-5 text-muted">
                  <span className="mt-0.5 shrink-0 text-quiet">
                    <XIcon width={20} height={20} />
                  </span>
                  <span className="t-body">{row.them}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Section>

      {/* ============================ Services ============================ */}
      <Section id="services" surface="stone" bordered aria-labelledby="services-title">
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.services.eyebrow}</Eyebrow>
          <h2 id="services-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.services.title}
          </h2>
          <p className="t-lead mt-4 text-muted">{t.services.intro}</p>
        </AnimatedSection>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((s) => {
            const copy = t.services.items[s.slug];
            const Icon = SERVICE_ICONS[s.icon];
            return (
              <motion.li key={s.slug} variants={scaleIn} whileHover={{ y: -6 }}>
                <LinkCard
                  href={`/services/${s.slug}`}
                  surface="parchment"
                  className="flex h-full flex-col transition-shadow duration-300 hover:shadow-xl hover:shadow-azure/10"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="inline-flex h-12 w-12 items-center justify-center rounded-pill bg-sage text-spruce transition-colors group-hover:bg-azure group-hover:text-white">
                      {Icon ? <Icon width={24} height={24} /> : null}
                    </span>
                    {s.lead ? (
                      <span className="t-mono-caption rounded-pill bg-spruce px-2.5 py-1 text-on-dark">
                        {t.services.eyebrow}
                      </span>
                    ) : (
                      <span className="t-mono-caption text-quiet">{s.code}</span>
                    )}
                  </div>
                  <h3 className="t-h3 mt-5 text-spruce">{copy?.name}</h3>
                  <p className="t-body mt-2 grow text-muted">{copy?.blurb}</p>
                  <span className="t-mono mt-5 inline-flex items-center gap-1.5 text-azure">
                    {t.services.learnMore}
                    <ArrowRightIcon
                      width={16}
                      height={16}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </LinkCard>
              </motion.li>
            );
          })}
        </motion.ul>
      </Section>

      {/* ========================= How it works ========================= */}
      <Section surface="parchment" bordered aria-labelledby="how-title">
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.how.eyebrow}</Eyebrow>
          <h2 id="how-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.how.title}
          </h2>
        </AnimatedSection>

        <motion.ol
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3"
        >
          {t.how.steps.map((step, i) => (
            <motion.li
              key={step.title}
              variants={fadeInLeft}
              className="relative rounded-card border border-line bg-stone p-7 lg:p-9"
            >
              <span className="t-display block text-[3.5rem] leading-none text-azure/25">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="t-h3 mt-5 text-spruce">{step.title}</h3>
              <p className="t-body mt-3 text-muted">{step.body}</p>
            </motion.li>
          ))}
        </motion.ol>
      </Section>

      {/* ===================== Providers / care team ===================== */}
      <Section id="about" surface="sage" aria-labelledby="about-title">
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.providers.eyebrow}</Eyebrow>
          <h2 id="about-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.providers.title}
          </h2>
        </AnimatedSection>

        <AnimatedSection
          variant="staggerContainer"
          className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]"
        >
          <motion.div variants={fadeInUp}>
            <Card className="flex h-full flex-col gap-6 sm:flex-row sm:items-start">
              <div className="shrink-0">
                <div className="flex h-28 w-28 items-center justify-center rounded-card border border-line bg-stone">
                  <span className="t-display text-spruce/70" aria-hidden="true">
                    M
                  </span>
                </div>
                <p className="t-mono-caption mt-2 max-w-28 text-muted">
                  photo: pending
                </p>
              </div>
              <div>
                <h3 className="t-h3 text-spruce">{t.providers.marcus.name}</h3>
                <p className="t-mono mt-1 text-muted">
                  {t.providers.marcus.credential}
                </p>
                <p className="t-body mt-4 text-ink/80">{t.providers.marcus.bio}</p>
              </div>
            </Card>
          </motion.div>

          <motion.div variants={fadeInUp}>
            <Card surface="parchment" className="flex h-full flex-col">
              <span className="t-mono-caption inline-flex w-fit rounded-pill bg-sage px-3 py-1 text-spruce">
                {t.providers.director.label}
              </span>
              <h3 className="t-h3 mt-5 text-spruce">{t.providers.director.name}</h3>
              <p className="t-body mt-3 text-muted">{t.providers.director.bio}</p>
            </Card>
          </motion.div>
        </AnimatedSection>
      </Section>

      {/* ============================ Reviews ============================ */}
      <Section surface="parchment" bordered aria-labelledby="reviews-title">
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.reviews.eyebrow}</Eyebrow>
          <h2 id="reviews-title" className="t-h2 mt-4 text-spruce text-balance">
            {t.reviews.title}
          </h2>
          <p className="t-lead mt-4 text-muted">{t.reviews.intro}</p>
        </AnimatedSection>

        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-3"
        >
          {[0, 1, 2].map((i) => (
            <motion.li key={i} variants={scaleIn}>
              <Card surface="stone" className="flex h-full flex-col">
                <div className="flex gap-1 text-quiet" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <svg
                      key={s}
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.4}
                    >
                      <path d="m12 4 2.3 5 5.5.5-4.2 3.7 1.3 5.4L12 20.7 7.1 23.6l1.3-5.4-4.2-3.7 5.5-.5Z" />
                    </svg>
                  ))}
                </div>
                <blockquote className="t-body mt-4 grow text-muted">
                  {t.reviews.placeholder}
                </blockquote>
                <p className="t-mono-caption mt-5 text-quiet">
                  — {t.reviews.attribution}
                </p>
              </Card>
            </motion.li>
          ))}
        </motion.ul>
      </Section>

      {/* ============================== FAQ ============================== */}
      <Section id="faq" surface="stone" bordered aria-labelledby="faq-title">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <AnimatedSection>
            <Eyebrow>{t.faq.eyebrow}</Eyebrow>
            <h2 id="faq-title" className="t-h2 mt-4 text-spruce text-balance">
              {t.faq.title}
            </h2>
          </AnimatedSection>

          <div className="divide-y divide-line border-y border-line">
            {t.faq.items.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer items-center justify-between gap-4 text-spruce marker:content-['']">
                  <span className="t-h3 text-[1.125rem]">{item.q}</span>
                  <span
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-pill border border-line transition-transform group-open:rotate-45"
                    aria-hidden="true"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      width={16}
                      height={16}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.6}
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </summary>
                <p className="t-body mt-3 max-w-2xl text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </Section>

      {/* ========================= Service areas ========================= */}
      <Section
        id="service-areas"
        surface="parchment"
        bordered
        aria-labelledby="areas-title"
      >
        <AnimatedSection className="max-w-2xl">
          <Eyebrow>{t.footer.areasHeading}</Eyebrow>
          <h2 id="areas-title" className="t-h2 mt-4 text-spruce text-balance">
            {NAP.addressLocality} &amp; surrounding communities
          </h2>
        </AnimatedSection>
        <motion.ul
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={inViewport}
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {SERVICE_AREAS.map((area) => (
            <motion.li
              key={area}
              variants={fadeInUp}
              className="t-body rounded-pill border border-line bg-stone px-4 py-2 text-ink"
            >
              {area}
            </motion.li>
          ))}
        </motion.ul>
      </Section>

      {/* =========================== Final CTA =========================== */}
      <section className="relative isolate overflow-hidden bg-deepnavy text-on-dark">
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute inset-0 ambient-aurora" />
          <div className="absolute inset-0 ambient-grid" />
        </div>
        <AnimatedSection className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="t-h1 text-white text-balance">{t.finalCta.title}</h2>
              <p className="t-lead mt-4 text-on-dark/75">{t.finalCta.body}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <Button href={NAP.bookingUrl} variant="onDark" size="lg">
                <CalendarIcon width={18} height={18} />
                {t.finalCta.ctaPrimary}
              </Button>
              <a
                href={`tel:${NAP.phone}`}
                className="inline-flex items-center justify-center gap-2 rounded-pill border border-white/30 px-7 py-3.5 text-base font-medium text-on-dark transition-colors hover:border-teal hover:text-teal-soft"
              >
                <PhoneIcon width={18} height={18} />
                {t.finalCta.ctaSecondary}
              </a>
            </div>
          </div>
        </AnimatedSection>
      </section>

      {/* ====================== Follow on Instagram ====================== */}
      {(() => {
        const ig = SOCIAL_LINKS.find((s) => s.key === "instagram");
        if (!ig) return null;
        return (
          <Section surface="stone" bordered aria-labelledby="social-title">
            <AnimatedSection className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-xl">
                <Eyebrow>{t.social.eyebrow}</Eyebrow>
                <h2
                  id="social-title"
                  className="t-h2 mt-4 text-spruce text-balance"
                >
                  {t.social.heading}
                </h2>
                <p className="t-lead mt-4 text-muted">{t.social.body}</p>
              </div>
              <Button
                href={ig.href}
                target="_blank"
                rel="noopener noreferrer"
                size="lg"
                className="w-full shrink-0 sm:w-auto"
              >
                <InstagramIcon width={18} height={18} />
                {t.social.cta}
              </Button>
            </AnimatedSection>

            <motion.ul
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={inViewport}
              className="mt-12 grid grid-cols-3 gap-3 sm:gap-4 lg:grid-cols-6"
            >
              {Array.from({ length: 6 }).map((_, i) => (
                <motion.li key={i} variants={scaleIn}>
                  <a
                    href={ig.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${t.social.thumbAlt} — ${ig.handle}`}
                    className="group flex aspect-square flex-col items-center justify-center gap-2 rounded-card border border-line bg-parchment text-quiet transition-colors hover:border-spruce hover:text-spruce"
                  >
                    <InstagramIcon width={22} height={22} />
                    <span className="t-mono-caption px-2 text-center">
                      {`{{TODO: IG thumbnail}}`}
                    </span>
                  </a>
                </motion.li>
              ))}
            </motion.ul>
          </Section>
        );
      })()}
    </main>
  );
}
