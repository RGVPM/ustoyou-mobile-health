import type { Metadata } from "next";
import { WeightLossTelehealth } from "@/components/WeightLossTelehealth";
import { PageShell } from "@/components/PageShell";
import { weightLossTx } from "@/lib/telehealth-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID } from "@/lib/jsonld";

const fp = weightLossTx.en;

export const metadata: Metadata = {
  title: fp.metaTitle,
  description: fp.metaDescription,
  alternates: { canonical: "/telehealth/weight-loss" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/telehealth/weight-loss`,
    title: fp.metaTitle,
    description: fp.metaDescription,
  },
  twitter: { card: "summary_large_image", title: fp.metaTitle },
};

function buildJsonLd() {
  const url = `${SITE_URL}/telehealth/weight-loss`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: fp.h1,
        serviceType: "Telehealth weight management (GLP-1 / GLP-1/GIP)",
        description: fp.definition,
        url,
        provider: { "@id": CLINIC_ID },
        areaServed: { "@type": "State", name: "Texas" },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: url,
          availableLanguage: ["en", "es"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: fp.faq.map((item) => ({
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
          { "@type": "ListItem", position: 2, name: "Telehealth", item: `${SITE_URL}/telehealth` },
          { "@type": "ListItem", position: 3, name: "Weight Loss", item: url },
        ],
      },
    ],
  };
}

export default function WeightLossTelehealthPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
      />
      <PageShell>
        <WeightLossTelehealth />
      </PageShell>
    </>
  );
}
