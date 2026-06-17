"use client";

import { LanguageProvider, useLang } from "./LanguageProvider";
import { Nav } from "./Nav";
import { Footer } from "./Footer";

function ShellInner({ children }: { children: React.ReactNode }) {
  const { t } = useLang();
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-pill focus:bg-spruce focus:px-4 focus:py-2 focus:text-on-dark"
      >
        {t.skipToContent}
      </a>
      <Nav />
      {children}
      <Footer />
    </>
  );
}

/**
 * Shared chrome for every page: language context + skip link + Nav + Footer.
 * The page's own content (which must render its own <main id="main">) is passed
 * as children and rendered inside the language provider so it can use useLang().
 */
export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <LanguageProvider>
      <ShellInner>{children}</ShellInner>
    </LanguageProvider>
  );
}
