import type { Metadata } from "next";
import { ServicesHub } from "@/components/ServicesHub";
import { PageShell } from "@/components/PageShell";
import { content } from "@/lib/content";
import { serviceUI } from "@/lib/services-content";
import { SITE_URL, SERVICES } from "@/lib/site";
import { clinicNode } from "@/lib/jsonld";

const ui = serviceUI.en;

export const metadata: Metadata = {
  title: ui.hubMetaTitle,
  description: ui.hubMetaDescription,
  alternates: { canonical: "/services" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/services`,
    title: ui.hubMetaTitle,
    description: ui.hubMetaDescription,
  },
  twitter: { card: "summary_large_image", title: ui.hubMetaTitle },
};

function buildJsonLd() {
  const en = content.en;
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/services/#list`,
        name: ui.hubMetaTitle,
        itemListElement: SERVICES.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: en.services.items[s.slug]?.name,
          url: `${SITE_URL}/services/${s.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/services/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Services",
            item: `${SITE_URL}/services`,
          },
        ],
      },
    ],
  };
}

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <PageShell>
        <ServicesHub />
      </PageShell>
    </>
  );
}
