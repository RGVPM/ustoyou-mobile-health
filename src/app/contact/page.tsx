import type { Metadata } from "next";
import { ContactPage } from "@/components/ContactPage";
import { PageShell } from "@/components/PageShell";
import { contact } from "@/lib/pages-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID } from "@/lib/jsonld";

const c = contact.en;

export const metadata: Metadata = {
  title: c.metaTitle,
  description: c.metaDescription,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/contact`,
    title: c.metaTitle,
    description: c.metaDescription,
  },
  twitter: { card: "summary_large_image", title: c.metaTitle },
};

function buildJsonLd() {
  const url = `${SITE_URL}/contact`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "ContactPage",
        "@id": `${url}#page`,
        name: c.h1,
        description: c.metaDescription,
        url,
        inLanguage: "en",
        about: { "@id": CLINIC_ID },
        mainEntity: { "@id": CLINIC_ID },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Contact", item: url },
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
        <ContactPage />
      </PageShell>
    </>
  );
}
