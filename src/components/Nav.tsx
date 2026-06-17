"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Logo } from "./Logo";
import { Button } from "./Button";
import { GlobeIcon } from "./icons";
import { useLang } from "./LanguageProvider";
import { NAV_ITEMS, NAP } from "@/lib/site";

function LangToggle({ className = "" }: { className?: string }) {
  const { lang, toggle, t } = useLang();
  return (
    <button
      type="button"
      onClick={toggle}
      className={`inline-flex items-center gap-1.5 rounded-pill border border-line px-3 py-2 text-[0.8125rem] font-medium text-navy transition-colors hover:border-azure hover:text-azure ${className}`}
      aria-label={`Switch language to ${t.otherLangName}`}
    >
      <GlobeIcon width={16} height={16} />
      <span aria-hidden="true">{lang === "en" ? "EN" : "ES"}</span>
      <span className="text-quiet" aria-hidden="true">
        /
      </span>
      <span className="text-muted" aria-hidden="true">
        {lang === "en" ? "ES" : "EN"}
      </span>
    </button>
  );
}

export function Nav() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  // Glassy backdrop fades in only once the page is scrolled — at the very top
  // the bar is solid (readable over the dark hero and every light page alike).
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLabels: Record<string, string> = {
    services: t.nav.services,
    telehealth: t.nav.telehealth,
    guides: t.nav.guides,
    serviceAreas: t.nav.serviceAreas,
    pricing: t.nav.pricing,
    about: t.nav.about,
    contact: t.nav.contact,
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-line bg-parchment/80 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-parchment"
      }`}
    >
      <nav
        className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-20"
        aria-label="Primary"
      >
        <Link href="/" className="text-spruce" aria-label={`${NAP.name} — home`}>
          <Logo />
        </Link>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.key}>
              <a
                href={item.href}
                className="t-body text-muted transition-colors hover:text-azure"
              >
                {navLabels[item.key]}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 lg:flex">
          <LangToggle />
          <Button href={NAP.bookingUrl} size="md">
            {t.nav.book}
          </Button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 lg:hidden">
          <LangToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-line text-spruce"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Menu"
          >
            <svg
              viewBox="0 0 24 24"
              width={20}
              height={20}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.6}
              strokeLinecap="round"
              aria-hidden="true"
            >
              {open ? (
                <path d="m6 6 12 12M18 6 6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile menu panel */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-line bg-parchment lg:hidden"
        >
          <ul className="mx-auto flex w-full max-w-6xl flex-col px-5 py-3 sm:px-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="t-body block border-b border-line py-3 text-ink"
                >
                  {navLabels[item.key]}
                </a>
              </li>
            ))}
            <li className="pt-4">
              <Button
                href={NAP.bookingUrl}
                size="lg"
                className="w-full"
                onClick={() => setOpen(false)}
              >
                {t.nav.book}
              </Button>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
