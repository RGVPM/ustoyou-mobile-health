import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { WeightLossCity } from "@/components/WeightLossCity";
import { PageShell } from "@/components/PageShell";
import {
  cityContent,
  telehealthUI,
  CITY_SLUGS,
  getCity,
} from "@/lib/telehealth-content";
import { SITE_URL } from "@/lib/site";
import { clinicNode, CLINIC_ID } from "@/lib/jsonld";

// Only the focused set of city slugs are valid routes; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return CITY_SLUGS.map((city) => ({ city }));
}

type Params = { params: Promise<{ city: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { city } = await params;
  const c = cityContent.en[city];
  if (!c) return {};
  const url = `${SITE_URL}/telehealth/weight-loss/${city}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: `/telehealth/weight-loss/${city}` },
    openGraph: {
      type: "website",
      url,
      title: c.metaTitle,
      description: c.metaDescription,
    },
    twitter: { card: "summary_large_image", title: c.metaTitle },
  };
}

function buildJsonLd(slug: string) {
  const c = cityContent.en[slug];
  const meta = getCity(slug);
  const ui = telehealthUI.en;
  const name = meta?.name ?? slug;
  const url = `${SITE_URL}/telehealth/weight-loss/${slug}`;
  const h1 = `${ui.cityH1Prefix}${name}${ui.cityH1Suffix}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      clinicNode(),
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: h1,
        serviceType: "Telehealth weight management (GLP-1 / GLP-1/GIP)",
        description: c.definition,
        url,
        provider: { "@id": CLINIC_ID },
        areaServed: { "@type": "City", name: `${name}, TX` },
        availableChannel: {
          "@type": "ServiceChannel",
          serviceUrl: url,
          availableLanguage: ["en", "es"],
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: c.faq.map((item) => ({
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
          {
            "@type": "ListItem",
            position: 3,
            name: "Weight Loss",
            item: `${SITE_URL}/telehealth/weight-loss`,
          },
          { "@type": "ListItem", position: 4, name: `${name}, TX`, item: url },
        ],
      },
    ],
  };
}

export default async function WeightLossCityPage({ params }: Params) {
  const { city } = await params;
  if (!cityContent.en[city]) notFound();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd(city)) }}
      />
      <PageShell>
        <WeightLossCity slug={city} />
      </PageShell>
    </>
  );
}
