import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { PageShell } from "@/components/PageShell";
import { legalPages } from "@/lib/pages-content";
import { SITE_URL } from "@/lib/site";

const SLUG = "telehealth-consent" as const;
const page = legalPages.en[SLUG];

export const metadata: Metadata = {
  title: page.metaTitle,
  description: page.metaDescription,
  alternates: { canonical: `/${SLUG}` },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/${SLUG}`,
    title: page.metaTitle,
    description: page.metaDescription,
  },
  twitter: { card: "summary_large_image", title: page.metaTitle },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
    { "@type": "ListItem", position: 2, name: page.h1, item: `${SITE_URL}/${SLUG}` },
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PageShell>
        <LegalPage slug={SLUG} />
      </PageShell>
    </>
  );
}
