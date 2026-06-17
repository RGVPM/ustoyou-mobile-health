import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";
import { CTABar } from "./CTABar";
import { PageTransition } from "./PageTransition";

/** App chrome: sticky header + content + footer + mobile CTA bar. */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-[var(--radius-sm)] focus:bg-[var(--color-primary)] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Header />
      {/* pb to clear the mobile sticky CTA bar */}
      <main id="main" className="pb-20 md:pb-0">
        <PageTransition>{children}</PageTransition>
      </main>
      <Footer />
      <CTABar />
    </>
  );
}
