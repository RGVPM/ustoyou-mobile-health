import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServiceDetail } from "@/components/ServiceDetail";
import { PageShell } from "@/components/PageShell";
import { content } from "@/lib/content";
import { servicePages } from "@/lib/services-content";
import { SITE_URL, SERVICE_SLUGS, SERVICE_AREAS, getService } from "@/lib/site";
import { clinicNode, CLINIC_ID, prune } from "@/lib/jsonld";

// Only the known service slugs are valid routes; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const sp = servicePages.en[slug];
  if (!sp) return {};
  const url = `${SITE_URL}/services/${slug}`;
  return {
    title: sp.metaTitle,
    description: sp.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: "website",
      url,
      title: sp.metaTitle,
      description: sp.metaDescription,
    },
    twitter: { card: "summary_large_image", title: sp.metaTitle },
  };
}

function buildJsonLd(slug: string) {
  const en = content.en;
  const sp = servicePages.en[slug];
  const meta = getService(slug);
  const name = en.services.items[slug]?.name ?? sp.h1;
  const url = `${SITE_URL}/services/${slug}`;

  const service = prune({
    "@type": "Service",
    "@id": `${url}#service`,
    name,
    serviceType: name,
    description: sp.definition,
    url,
    provider: { "@id": CLINIC_ID },
    areaServed: SERVICE_AREAS.map((a) => ({ "@type": "City", name: a })),
  });

  const procedure = meta?.isProcedure
    ? {
        "@type": "MedicalProcedure",
        "@id": `${url}#procedure`,
        name,
        description: sp.definition,
      }
    : undefined;

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: sp.faq.map((item) => ({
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
        name: "Services",
        item: `${SITE_URL}/services`,
      },
      { "@type": "ListItem", position: 3, name, item: url },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [clinicNode(), service, procedure, faqPage, breadcrumb].filter(
      Boolean,
    ),
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  if (!servicePages.en[slug]) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(slug)) }}
      />
      <PageShell>
        <ServiceDetail slug={slug} />
      </PageShell>
    </>
  );
}
