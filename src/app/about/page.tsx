import type { Metadata } from "next";
import { AboutPage } from "@/components/AboutPage";
import { PageShell } from "@/components/PageShell";
import { content } from "@/lib/content";
import { about } from "@/lib/pages-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID, real, prune } from "@/lib/jsonld";

const a = about.en;

export const metadata: Metadata = {
  title: a.metaTitle,
  description: a.metaDescription,
  alternates: { canonical: "/about" },
  openGraph: {
    type: "website",
    url: `${SITE_URL}/about`,
    title: a.metaTitle,
    description: a.metaDescription,
  },
  twitter: { card: "summary_large_image", title: a.metaTitle },
};

function buildJsonLd() {
  const en = content.en;
  const url = `${SITE_URL}/about`;

  const marcus = prune({
    "@type": "Person",
    "@id": `${SITE_URL}/#marcus`,
    name: en.providers.marcus.name,
    jobTitle: "Family Nurse Practitioner, Board Certified (FNP-BC)",
    description: real(en.providers.marcus.bio),
    worksFor: { "@id": CLINIC_ID },
  });

  // Medical Director — role only; name is {{TODO}} and pruned from schema.
  const director = prune({
    "@type": "Physician",
    "@id": `${SITE_URL}/#director`,
    name: real(en.providers.director.name),
    description:
      "Medical Director — collaborating physician providing clinical oversight.",
    worksFor: { "@id": CLINIC_ID },
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "AboutPage",
        "@id": `${url}#page`,
        name: a.h1,
        description: a.metaDescription,
        url,
        inLanguage: "en",
        about: { "@id": CLINIC_ID },
        mainEntity: { "@id": CLINIC_ID },
      },
      marcus,
      director,
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "About", item: url },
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
        <AboutPage />
      </PageShell>
    </>
  );
}
