import type { Metadata } from "next";
import { TelehealthHub } from "@/components/TelehealthHub";
import { PageShell } from "@/components/PageShell";
import { telehealthHub } from "@/lib/telehealth-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID } from "@/lib/jsonld";

const hub = telehealthHub.en;

export const metadata: Metadata = {
  title: hub.metaTitle,
  description: hub.metaDescription,
  alternates: { canonical: "/telehealth" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/telehealth`,
    title: hub.metaTitle,
    description: hub.metaDescription,
  },
  twitter: { card: "summary_large_image", title: hub.metaTitle },
};

function buildJsonLd() {
  const url = `${SITE_URL}/telehealth`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#page`,
        name: hub.h1,
        description: hub.definition,
        url,
        inLanguage: "en",
        about: { "@id": CLINIC_ID },
        audience: { "@type": "MedicalAudience", geographicArea: { "@type": "State", name: "Texas" } },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: hub.faq.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: item.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Telehealth", item: url },
        ],
      },
    ],
  };
}

export default function TelehealthPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <PageShell>
        <TelehealthHub />
      </PageShell>
    </>
  );
}
