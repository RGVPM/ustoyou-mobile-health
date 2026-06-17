/**
 * JSON-LD @graph builders. A single MedicalBusiness node is referenced by @id
 * everywhere; service/area/FAQ/breadcrumb nodes point back to it.
 *
 * GROUNDING: `real()` strips any `TODO:` placeholder so we never publish
 * unconfirmed data into structured data, even though the placeholder still
 * renders visibly in the page for the client to fill in.
 */
import {
  SITE_URL,
  NAP,
  HOURS,
  SOCIAL_SAME_AS,
  SERVICE_AREAS,
  PROVIDER,
} from "@/data/site";
import { AGGREGATE_RATING, TESTIMONIALS } from "@/data/testimonials";
import type { FAQ } from "@/data/services";

export const real = (v: string | undefined): string | undefined =>
  v && !v.toLowerCase().includes("todo") ? v : undefined;

export function prune<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  ) as T;
}

export const CLINIC_ID = `${SITE_URL}/#clinic`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

function addressNode() {
  return prune({
    "@type": "PostalAddress",
    streetAddress: real("TODO: street address"),
    addressLocality: NAP.addressLocality,
    addressRegion: NAP.addressRegion,
    postalCode: real(NAP.postalCode),
    addressCountry: NAP.addressCountry,
  });
}

function openingHours() {
  // Schema.org day URIs.
  const map: Record<string, string> = {
    Monday: "https://schema.org/Monday",
    Tuesday: "https://schema.org/Tuesday",
    Wednesday: "https://schema.org/Wednesday",
    Thursday: "https://schema.org/Thursday",
    Friday: "https://schema.org/Friday",
    Saturday: "https://schema.org/Saturday",
    Sunday: "https://schema.org/Sunday",
  };
  return HOURS.filter((h) => !h.closed).map((h) =>
    prune({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: map[h.day],
      opens: h.opens,
      closes: h.closes,
    }),
  );
}

/** MedicalBusiness node. `minimal` returns just an @id pointer. */
export function clinicNode({ minimal = false }: { minimal?: boolean } = {}) {
  if (minimal) return { "@id": CLINIC_ID };
  return prune({
    "@type": ["MedicalBusiness", "MedicalClinic"],
    "@id": CLINIC_ID,
    name: NAP.name,
    description:
      "Mobile medical practice bringing board-certified, in-home care to San Antonio and greater Bexar County — sick visits, IV therapy, medical weight loss, sclerotherapy, physicals, and pediatric & family care.",
    url: SITE_URL,
    telephone: real(NAP.phoneDisplay),
    email: real(NAP.email),
    priceRange: NAP.priceRange,
    address: addressNode(),
    geo: prune({
      "@type": "GeoCoordinates",
      latitude: NAP.latitude,
      longitude: NAP.longitude,
    }),
    areaServed: SERVICE_AREAS.map((a) => ({ "@type": "City", name: a })),
    availableService: undefined,
    medicalSpecialty: ["PrimaryCare", "Pediatric"],
    openingHoursSpecification: openingHours(),
    sameAs: SOCIAL_SAME_AS.length ? SOCIAL_SAME_AS : undefined,
    employee: prune({
      "@type": "Person",
      name: PROVIDER.name,
      jobTitle: PROVIDER.title,
    }),
    aggregateRating: prune({
      "@type": "AggregateRating",
      ratingValue: AGGREGATE_RATING.ratingValue,
      reviewCount: AGGREGATE_RATING.reviewCount,
      bestRating: AGGREGATE_RATING.bestRating,
    }),
    review: TESTIMONIALS.map((t) =>
      prune({
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: t.rating,
          bestRating: 5,
        },
        author: { "@type": "Person", name: t.name },
        reviewBody: t.quote,
      }),
    ),
  });
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: NAP.name,
    publisher: { "@id": CLINIC_ID },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/services?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqNode(url: string, faqs: FAQ[]) {
  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}

export type Crumb = { name: string; url: string };
export function breadcrumbNode(url: string, crumbs: Crumb[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: c.url,
    })),
  };
}

/** Render a @graph as a <script> string. */
export function graph(...nodes: unknown[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}
