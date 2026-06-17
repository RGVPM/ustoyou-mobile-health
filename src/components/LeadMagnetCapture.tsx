"use client";

import { useState } from "react";
import { CheckCircle2, FileText } from "lucide-react";
import { Button } from "@/components/ui/Button";

/**
 * Lead magnet: "Free Guide — When to Choose a House Call vs. the ER".
 *
 * TODO: wire `onSubmit` to the client's email/CRM (e.g. a Netlify form, GHL
 * webhook, or Aesthetic Record). Currently captures client-side only and shows
 * a success state. The guide PDF link is also a TODO.
 */
export function LeadMagnetCapture() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // TODO: POST to email/CRM endpoint before showing success.
    setDone(true);
  }

  return (
    <div className="card-base grid items-center gap-8 overflow-hidden p-8 md:grid-cols-2 md:p-10">
      <div>
        <span className="t-eyebrow mb-3 flex items-center gap-2">
          <FileText className="h-4 w-4" aria-hidden /> Free guide
        </span>
        <h2 className="t-h2">When to Choose a House Call vs. the ER</h2>
        <p className="t-lead mt-3">
          A simple, printable guide to help you decide where to go when someone&apos;s
          sick — and when an at-home visit is the smarter, faster choice.
        </p>
      </div>

      {done ? (
        <div className="flex flex-col items-start gap-3 rounded-[var(--radius-card)] bg-[var(--color-success-bg)] p-6 text-[var(--color-success)]">
          <CheckCircle2 className="h-8 w-8" aria-hidden />
          <p className="font-semibold text-[var(--color-ink)]">
            You&apos;re all set! Check your inbox for the guide.
          </p>
          <p className="text-sm text-[var(--color-ink-soft)]">
            {/* TODO: replace with the real guide delivery / download link. */}
            Guide delivery is a launch TODO — connect your email provider.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
          <label htmlFor="lead-email" className="text-sm font-medium text-[var(--color-ink)]">
            Get the free guide by email
          </label>
          <div className="flex flex-col gap-3 sm:flex-row">
            <input
              id="lead-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              className="min-h-11 flex-1 rounded-[var(--radius-sm)] border border-[var(--color-line)] bg-[var(--color-surface)] px-4 py-2.5 text-base text-[var(--color-ink)] placeholder:text-[var(--color-muted)] focus-visible:border-[var(--color-primary)]"
            />
            <Button type="submit" variant="cta" size="md">
              Send it to me
            </Button>
          </div>
          <p className="text-xs text-[var(--color-muted)]">
            No spam. Unsubscribe anytime.
          </p>
        </form>
      )}
    </div>
  );
}
