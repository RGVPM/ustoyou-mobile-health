"use client";

import Link from "next/link";
import { Logo } from "./Logo";
import { useLang } from "./LanguageProvider";
import { InstagramIcon, FacebookIcon } from "./icons";
import { NAP, SERVICES, SERVICE_AREAS, SOCIAL_LINKS } from "@/lib/site";

const SOCIAL_ICONS: Record<
  string,
  (props: React.SVGProps<SVGSVGElement>) => React.ReactElement
> = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
};

export function Footer() {
  const { t } = useLang();
  const year = 2026; // {{TODO: render dynamically once a build/runtime date source is wired}}

  return (
    <footer
      id="contact"
      className="on-spruce scroll-mt-20 border-t border-line bg-spruce text-on-dark"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-4 lg:gap-8">
          {/* Brand + NAP */}
          <div className="col-span-2 md:col-span-1">
            <span className="text-on-dark">
              <Logo />
            </span>
            <p className="t-body mt-5 max-w-xs text-on-dark/75">{t.footer.tagline}</p>

            <address className="mt-6 not-italic">
              <p className="t-mono-caption text-on-dark/55">
                {t.footer.contactHeading}
              </p>
              <ul className="mt-2 space-y-1.5">
                <li>
                  <a
                    href={`tel:${NAP.phone}`}
                    className="t-body text-on-dark hover:underline"
                  >
                    {NAP.phone}
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${NAP.email}`}
                    className="t-body text-on-dark hover:underline"
                  >
                    {NAP.email}
                  </a>
                </li>
                <li className="t-body text-on-dark/75">
                  {NAP.addressLocality}, {NAP.addressRegion} {NAP.postalCode}
                </li>
              </ul>
            </address>

            {/* Social */}
            {SOCIAL_LINKS.length > 0 && (
              <div className="mt-6">
                <p className="t-mono-caption text-on-dark/55">
                  {t.social.followHeading}
                </p>
                <ul className="mt-3 flex flex-wrap gap-2.5">
                  {SOCIAL_LINKS.map((s) => {
                    const Icon = SOCIAL_ICONS[s.key];
                    return (
                      <li key={s.key}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={s.handle ? `${s.label} ${s.handle}` : s.label}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-pill border border-on-dark/40 text-on-dark transition-colors hover:bg-on-dark/10"
                        >
                          {Icon ? <Icon width={20} height={20} /> : null}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>

          {/* Services */}
          <nav aria-label={t.footer.servicesHeading}>
            <p className="t-mono-caption text-on-dark/55">
              {t.footer.servicesHeading}
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/telehealth"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.nav.telehealth}
                </Link>
              </li>
              <li>
                <Link
                  href="/guides"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.nav.guides}
                </Link>
              </li>
              {SERVICES.map((s) => (
                <li key={s.slug}>
                  <a
                    href={`/services/${s.slug}`}
                    className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                  >
                    {t.services.items[s.slug]?.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Service areas */}
          <nav aria-label={t.footer.areasHeading}>
            <p className="t-mono-caption text-on-dark/55">
              {t.footer.areasHeading}
            </p>
            <ul className="mt-4 space-y-2.5">
              {SERVICE_AREAS.map((area) => (
                <li key={area} className="t-body text-on-dark/80">
                  {area}
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label={t.footer.legalHeading}>
            <p className="t-mono-caption text-on-dark/55">
              {t.footer.legalHeading}
            </p>
            <ul className="mt-4 space-y-2.5">
              <li>
                <Link
                  href="/privacy"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.footer.privacy}
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.footer.terms}
                </Link>
              </li>
              <li>
                <Link
                  href="/telehealth-consent"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.footer.telehealthConsent}
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.footer.refund}
                </Link>
              </li>
              <li>
                <Link
                  href="/accessibility"
                  className="t-body text-on-dark/80 transition-colors hover:text-on-dark"
                >
                  {t.footer.accessibility}
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* Medical disclaimer */}
        <div className="mt-14 border-t border-on-dark/15 pt-8">
          <p className="t-mono-caption text-on-dark/55">
            {t.footer.disclaimerHeading}
          </p>
          <p className="t-caption mt-3 max-w-3xl text-on-dark/70">
            {t.footer.disclaimer}
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-on-dark/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="t-caption text-on-dark/60">
            © {year} {NAP.name}. {t.footer.rights}
          </p>
          <p className="t-mono-caption text-on-dark/45">
            San Antonio, TX · {NAP.addressCountry}
          </p>
        </div>
      </div>
    </footer>
  );
}
