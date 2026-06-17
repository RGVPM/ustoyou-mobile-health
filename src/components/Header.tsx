"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X, Phone, CalendarCheck } from "lucide-react";
import { Logo } from "./Logo";
import { Button } from "./ui/Button";
import { NAV_ITEMS, NAP, BOOKING_URL } from "@/data/site";
import { cn } from "@/lib/utils";

/** Sticky header that condenses on scroll; Radix dialog mobile menu. */
export function Header() {
  const [condensed, setCondensed] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 border-b transition-all duration-300",
        condensed
          ? "border-[var(--color-line)] bg-white/85 py-2 backdrop-blur-md"
          : "border-transparent bg-white/60 py-3.5 backdrop-blur",
      )}
    >
      <div className="container-page flex items-center justify-between gap-4">
        <Logo />

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-[0.95rem] font-medium text-[var(--color-ink-soft)] transition-colors hover:text-[var(--color-primary)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button href={NAP.phoneHref} variant="outline" size="sm">
            <Phone className="h-4 w-4" strokeWidth={2} aria-hidden />
            {NAP.phoneDisplay}
          </Button>
          <Button href={BOOKING_URL} variant="cta" size="sm" external>
            <CalendarCheck className="h-4 w-4" strokeWidth={2} aria-hidden />
            Book
          </Button>
        </div>

        {/* Mobile menu */}
        <Dialog.Root open={open} onOpenChange={setOpen}>
          <Dialog.Trigger asChild>
            <button
              className="grid h-11 w-11 place-items-center rounded-[var(--radius-sm)] text-[var(--color-ink)] md:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" aria-hidden />
            </button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-[var(--color-ink)]/40 backdrop-blur-sm data-[state=open]:animate-[fade-in_0.2s_ease]" />
            <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col gap-2 bg-[var(--color-surface)] p-6 shadow-2xl data-[state=open]:animate-[slide-in_0.25s_ease]">
              <div className="mb-4 flex items-center justify-between">
                <Logo />
                <Dialog.Close asChild>
                  <button
                    className="grid h-11 w-11 place-items-center rounded-[var(--radius-sm)] text-[var(--color-ink)]"
                    aria-label="Close menu"
                  >
                    <X className="h-6 w-6" aria-hidden />
                  </button>
                </Dialog.Close>
              </div>
              <Dialog.Title className="sr-only">Site menu</Dialog.Title>
              <nav className="flex flex-col" aria-label="Mobile">
                {NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="border-b border-[var(--color-line-soft)] py-3.5 text-lg font-medium text-[var(--color-ink)]"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <div className="mt-auto flex flex-col gap-3 pt-6">
                <Button href={BOOKING_URL} variant="cta" size="lg" external>
                  <CalendarCheck className="h-5 w-5" strokeWidth={2} aria-hidden />
                  Book Appointment
                </Button>
                <Button href={NAP.phoneHref} variant="outline" size="lg">
                  <Phone className="h-5 w-5" strokeWidth={2} aria-hidden />
                  Call {NAP.phoneDisplay}
                </Button>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
