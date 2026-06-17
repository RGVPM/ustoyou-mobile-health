import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageShell } from "@/components/PageShell";
import { ServiceDetail } from "@/components/ServiceDetail";
import { JsonLd } from "@/components/JsonLd";
import { SERVICE_SLUGS, getService } from "@/data/services";
import { SITE_URL, SERVICE_AREAS } from "@/data/site";
import {
  clinicNode,
  faqNode,
  breadcrumbNode,
  graph,
  prune,
  CLINIC_ID,
} from "@/lib/jsonld";

// Only known service slugs are valid; anything else 404s.
export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  const url = `${SITE_URL}/services/${slug}`;
  return {
    title: service.metaTitle,
    description: service.metaDescription,
    alternates: { canonical: `/services/${slug}` },
    openGraph: {
      type: "website",
      url,
      title: service.metaTitle,
      description: service.metaDescription,
    },
    twitter: { card: "summary_large_image", title: service.metaTitle },
  };
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const url = `${SITE_URL}/services/${slug}`;

  const serviceNode = prune({
    "@type": "Service",
    "@id": `${url}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.definition,
    url,
    provider: { "@id": CLINIC_ID },
    areaServed: SERVICE_AREAS.map((a) => ({ "@type": "City", name: a })),
  });

  const procedureNode = service.isProcedure
    ? {
        "@type": "MedicalProcedure",
        "@id": `${url}#procedure`,
        name: service.name,
        description: service.definition,
      }
    : undefined;

  const jsonLd = graph(
    clinicNode(),
    serviceNode,
    procedureNode,
    faqNode(url, service.faq),
    breadcrumbNode(url, [
      { name: "Home", url: SITE_URL },
      { name: "Services", url: `${SITE_URL}/services` },
      { name: service.name, url },
    ]),
  );

  return (
    <PageShell>
      <JsonLd data={jsonLd} />
      <ServiceDetail service={service} />
    </PageShell>
  );
}
