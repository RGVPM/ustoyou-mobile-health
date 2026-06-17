import Link from "next/link";
import { Phone, Clock, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import {
  NAP,
  HOURS,
  SOCIAL_LINKS,
  SERVICE_AREAS,
  PROVIDER,
} from "@/data/site";
import { SERVICES } from "@/data/services";

// lucide-react no longer ships brand glyphs, so the social marks are inline SVGs.
function FacebookIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5 3.66 9.15 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.1 0 2.24.2 2.24.2v2.48h-1.26c-1.24 0-1.63.78-1.63 1.58v1.89h2.78l-.44 2.91h-2.34V22c4.78-.79 8.43-4.94 8.43-9.94Z" />
    </svg>
  );
}
function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 2c2.72 0 3.06.01 4.12.06 1.07.05 1.8.22 2.43.47.66.25 1.22.6 1.77 1.15.55.55.9 1.11 1.15 1.77.25.63.42 1.36.47 2.43.05 1.06.06 1.4.06 4.12s-.01 3.06-.06 4.12c-.05 1.07-.22 1.8-.47 2.43a4.9 4.9 0 0 1-1.15 1.77c-.55.55-1.11.9-1.77 1.15-.63.25-1.36.42-2.43.47-1.06.05-1.4.06-4.12.06s-3.06-.01-4.12-.06c-1.07-.05-1.8-.22-2.43-.47a4.9 4.9 0 0 1-1.77-1.15 4.9 4.9 0 0 1-1.15-1.77c-.25-.63-.42-1.36-.47-2.43C2.01 15.06 2 14.72 2 12s.01-3.06.06-4.12c.05-1.07.22-1.8.47-2.43.25-.66.6-1.22 1.15-1.77.55-.55 1.11-.9 1.77-1.15.63-.25 1.36-.42 2.43-.47C8.94 2.01 9.28 2 12 2Zm0 1.8c-2.67 0-2.99.01-4.04.06-.98.04-1.5.21-1.86.35-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.31.88-.35 1.86-.05 1.05-.06 1.37-.06 4.04s.01 2.99.06 4.04c.04.98.21 1.5.35 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.88.31 1.86.35 1.05.05 1.37.06 4.04.06s2.99-.01 4.04-.06c.98-.04 1.5-.21 1.86-.35.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.31-.88.35-1.86.05-1.05.06-1.37.06-4.04s-.01-2.99-.06-4.04c-.04-.98-.21-1.5-.35-1.86a3.1 3.1 0 0 0-.75-1.15 3.1 3.1 0 0 0-1.15-.75c-.36-.14-.88-.31-1.86-.35-1.05-.05-1.37-.06-4.04-.06Zm0 3.07a5.13 5.13 0 1 1 0 10.26 5.13 5.13 0 0 1 0-10.26Zm0 8.46a3.33 3.33 0 1 0 0-6.66 3.33 3.33 0 0 0 0 6.66Zm5.34-8.66a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z" />
    </svg>
  );
}
const SOCIAL_ICON = { facebook: FacebookIcon, instagram: InstagramIcon } as const;

export function Footer() {
  return (
    <footer className="on-dark mt-24 bg-[var(--color-primary-deep)] text-[var(--color-on-dark)]">
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4">
        {/* Brand + NAP */}
        <div className="lg:col-span-1">
          <Logo tone="dark" />
          <p className="mt-4 max-w-xs text-sm text-[var(--color-on-dark-muted)]">
            {NAP.tagline}
          </p>
          <p className="mt-4 text-sm text-[var(--color-on-dark-muted)]">
            Care led by {PROVIDER.name}.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIAL_LINKS.map((s) => {
              const SIcon = SOCIAL_ICON[s.key as keyof typeof SOCIAL_ICON];
              return (
                <a
                  key={s.key}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-[var(--color-on-dark)] transition-colors hover:bg-white/10"
                >
                  {SIcon && <SIcon className="h-5 w-5" aria-hidden />}
                </a>
              );
            })}
          </div>
        </div>

        {/* Services */}
        <nav aria-label="Services">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-on-dark-muted)]">
            Services
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}>
                <Link
                  href={`/services/${s.slug}`}
                  className="text-[var(--color-on-dark)]/90 transition-colors hover:text-white"
                >
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact + hours */}
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-on-dark-muted)]">
            Contact
          </h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a
                href={NAP.phoneHref}
                className="inline-flex items-center gap-2 font-semibold transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4" aria-hidden />
                {NAP.phoneDisplay}
              </a>
            </li>
            <li className="flex items-start gap-2 text-[var(--color-on-dark-muted)]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                {NAP.addressLocality}, {NAP.addressRegion} &amp; greater Bexar County
              </span>
            </li>
            <li className="flex items-start gap-2 text-[var(--color-on-dark-muted)]">
              <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
              <span>
                <dl className="space-y-0.5">
                  {HOURS.map((h) => (
                    <div key={h.day} className="flex justify-between gap-4">
                      <dt>{h.short}</dt>
                      <dd>{h.closed ? "Closed" : `${fmt(h.opens!)}–${fmt(h.closes!)}`}</dd>
                    </div>
                  ))}
                </dl>
              </span>
            </li>
          </ul>
        </div>

        {/* Areas */}
        <nav aria-label="Service areas">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-on-dark-muted)]">
            Areas we serve
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm">
            {SERVICE_AREAS.filter((a) => a !== "San Antonio").map((area) => {
              const slug = area.toLowerCase().replace(/\s+/g, "-");
              return (
                <li key={area}>
                  <Link
                    href={`/areas/${slug}`}
                    className="text-[var(--color-on-dark)]/90 transition-colors hover:text-white"
                  >
                    {area}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs text-[var(--color-on-dark-muted)] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {2026} {NAP.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <span>Built by The RGV Performance Marketing Team</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

/** "10:00" → "10 AM". */
function fmt(t: string) {
  const [h] = t.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour} ${period}`;
}
