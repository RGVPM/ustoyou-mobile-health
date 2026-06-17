import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GuideArticle } from "@/components/GuideArticle";
import { PageShell } from "@/components/PageShell";
import {
  guides,
  guideUI,
  GUIDE_SLUGS,
  GUIDE_PUBLISHED_ISO,
  GUIDE_UPDATED_ISO,
} from "@/lib/guides-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID, real, prune } from "@/lib/jsonld";

// Only the known guide slugs are valid routes; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const g = guides.en[slug];
  if (!g) return {};
  const url = `${SITE_URL}/guides/${slug}`;
  return {
    title: g.metaTitle,
    description: g.metaDescription,
    alternates: { canonical: `/guides/${slug}` },
    openGraph: {
      type: "article",
      url,
      title: g.metaTitle,
      description: g.metaDescription,
    },
    twitter: { card: "summary_large_image", title: g.metaTitle },
  };
}

function buildJsonLd(slug: string) {
  const g = guides.en[slug];
  const ui = guideUI.en;
  const url = `${SITE_URL}/guides/${slug}`;

  // Reviewer: Medical Director. Name/specialty are {{TODO}} → pruned, leaving a
  // valid Person node that still records the reviewer role.
  const reviewedBy = prune({
    "@type": "Person",
    name: real(ui.reviewerName),
    jobTitle: "Medical Director",
    description: real(ui.reviewerCredential),
  });

  const webPage = prune({
    "@type": "MedicalWebPage",
    "@id": `${url}#article`,
    name: g.h1,
    headline: g.h1,
    description: g.answer,
    url,
    inLanguage: "en",
    datePublished: GUIDE_PUBLISHED_ISO,
    dateModified: GUIDE_UPDATED_ISO,
    lastReviewed: GUIDE_UPDATED_ISO,
    author: { "@id": CLINIC_ID },
    publisher: { "@id": CLINIC_ID },
    reviewedBy,
  });

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: g.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
      {
        "@type": "ListItem",
        position: 2,
        name: "Guides",
        item: `${SITE_URL}/guides`,
      },
      { "@type": "ListItem", position: 3, name: g.h1, item: url },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [clinicNode(), webPage, faqPage, breadcrumb],
  };
}

export default async function GuidePage({ params }: Params) {
  const { slug } = await params;
  if (!guides.en[slug]) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(slug)) }}
      />
      <PageShell>
        <GuideArticle slug={slug} />
      </PageShell>
    </>
  );
}
