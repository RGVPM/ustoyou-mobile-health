import type { Metadata } from "next";
import { PricingPage } from "@/components/PricingPage";
import { PageShell } from "@/components/PageShell";
import { pricing } from "@/lib/pages-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID } from "@/lib/jsonld";

const p = pricing.en;

export const metadata: Metadata = {
  title: p.metaTitle,
  description: p.metaDescription,
  alternates: { canonical: "/pricing" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/pricing`,
    title: p.metaTitle,
    description: p.metaDescription,
  },
  twitter: { card: "summary_large_image", title: p.metaTitle },
};

// Prices are {{TODO}}, so no Offer/PriceSpecification is emitted (would be invalid).
function buildJsonLd() {
  const url = `${SITE_URL}/pricing`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "WebPage",
        "@id": `${url}#page`,
        name: p.h1,
        description: p.metaDescription,
        url,
        inLanguage: "en",
        about: { "@id": CLINIC_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Pricing", item: url },
        ],
      },
    ],
  };
}

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <PageShell>
        <PricingPage />
      </PageShell>
    </>
  );
}
