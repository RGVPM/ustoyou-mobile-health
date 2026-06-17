import { Phone, CalendarCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { BOOKING_URL, NAP } from "@/data/site";

type Props = {
  size?: "sm" | "md" | "lg";
  /** Use the dark-surface outline for the Call button. */
  dark?: boolean;
  className?: string;
  /** Hide the Call button (e.g. tight spaces). */
  bookOnly?: boolean;
};

/** The site's primary conversion pair: Book (coral) + Call (outline). */
export function CTAButtons({ size = "md", dark = false, className, bookOnly }: Props) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className ?? ""}`}>
      <Button href={BOOKING_URL} variant="cta" size={size} external>
        <CalendarCheck className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden />
        Book Appointment
      </Button>
      {!bookOnly && (
        <Button
          href={NAP.phoneHref}
          variant={dark ? "outlineDark" : "outline"}
          size={size}
        >
          <Phone className="h-[1.1em] w-[1.1em]" strokeWidth={2} aria-hidden />
          Call {NAP.phoneDisplay}
        </Button>
      )}
    </div>
  );
}
