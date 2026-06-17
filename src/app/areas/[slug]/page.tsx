import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { AreaDetail, areaFaqs } from "@/components/AreaDetail";
import { JsonLd } from "@/components/JsonLd";
import { AREA_SLUGS, getArea } from "@/data/areas";
import { SERVICES } from "@/data/services";
import { SITE_URL } from "@/data/site";
import {
  clinicNode,
  faqNode,
  breadcrumbNode,
  graph,
  CLINIC_ID,
} from "@/lib/jsonld";

export const dynamicParams = false;

export function generateStaticParams() {
  return AREA_SLUGS.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) return {};
  const url = `${SITE_URL}/areas/${slug}`;
  const title = `Mobile Doctor & IV Therapy in ${area.name}, TX`;
  const description = `In-home sick visits, IV therapy, weight loss, and family care in ${area.name}, TX. Board-certified house calls, evenings until 10 PM. Call (210) 420-0210.`;
  return {
    title,
    description,
    alternates: { canonical: `/areas/${slug}` },
    openGraph: { type: "website", url, title: `${title} | Us To You Mobile Health`, description },
    twitter: { card: "summary_large_image", title },
  };
}

export default async function AreaPage({ params }: Params) {
  const { slug } = await params;
  const area = getArea(slug);
  if (!area) notFound();

  const url = `${SITE_URL}/areas/${slug}`;

  const serviceAtPlace = {
    "@type": "Service",
    "@id": `${url}#service`,
    name: `In-home medical care in ${area.name}, TX`,
    serviceType: SERVICES.map((s) => s.name),
    provider: { "@id": CLINIC_ID },
    areaServed: { "@type": "City", name: `${area.name}, TX` },
    url,
  };

  const jsonLd = graph(
    clinicNode(),
    serviceAtPlace,
    faqNode(url, areaFaqs(area)),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Areas", url: `${SITE_URL}/areas` },
      { name: area.name, url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <AreaDetail area={area} />
    </PageShell>
  );
}
