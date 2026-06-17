import { Phone, CalendarCheck } from "lucide-react";
import { BOOKING_URL, NAP } from "@/data/site";

/**
 * Sticky bottom conversion bar — mobile only (the desktop sticky header already
 * carries Book + Call). Always visible so a CTA is one tap away.
 */
export function CTABar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-[var(--color-line)] bg-white/90 p-2.5 backdrop-blur-md md:hidden">
      <a
        href={NAP.phoneHref}
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] border border-[var(--color-line)] bg-white font-semibold text-[var(--color-ink)]"
      >
        <Phone className="h-5 w-5" strokeWidth={2} aria-hidden />
        Call
      </a>
      <a
        href={BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-pill)] bg-[var(--color-cta)] font-semibold text-[var(--color-ink)] shadow-[var(--shadow-card)]"
      >
        <CalendarCheck className="h-5 w-5" strokeWidth={2} aria-hidden />
        Book Now
      </a>
    </div>
  );
}
