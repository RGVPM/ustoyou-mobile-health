import type { Metadata } from "next";
import { GuidesHub } from "@/components/GuidesHub";
import { PageShell } from "@/components/PageShell";
import { GUIDES, guideUI, guides } from "@/lib/guides-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode } from "@/lib/jsonld";

const ui = guideUI.en;

export const metadata: Metadata = {
  title: ui.hubMetaTitle,
  description: ui.hubMetaDescription,
  alternates: { canonical: "/guides" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/guides`,
    title: ui.hubMetaTitle,
    description: ui.hubMetaDescription,
  },
  twitter: { card: "summary_large_image", title: ui.hubMetaTitle },
};

function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "ItemList",
        "@id": `${SITE_URL}/guides/#list`,
        name: ui.hubMetaTitle,
        itemListElement: GUIDES.map((g, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name: guides.en[g.slug]?.h1,
          url: `${SITE_URL}/guides/${g.slug}`,
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${SITE_URL}/guides/#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          {
            "@type": "ListItem",
            position: 2,
            name: "Guides",
            item: `${SITE_URL}/guides`,
          },
        ],
      },
    ],
  };
}

export default function GuidesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <PageShell>
        <GuidesHub />
      </PageShell>
    </>
  );
}
