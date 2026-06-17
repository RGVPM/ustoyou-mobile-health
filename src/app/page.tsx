import { SiteShell } from "@/components/SiteShell";
import { content } from "@/lib/content";
import { SITE_URL, NAP, SERVICES, SERVICE_AREAS, SOCIAL_SAME_AS } from "@/lib/site";

/**
 * JSON-LD for AI/answer engines and rich results. Canonical EN copy is used.
 *
 * Placeholder ({{TODO}}) values are pruned from structured data so the schema
 * stays valid — the unknown fields simply remain absent until confirmed, while
 * the same {{TODO}} markers stay visible in the rendered page.
 */
const real = (v: string | undefined): string | undefined =>
  v && !v.includes("{{TODO") ? v : undefined;

function prune<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as T;
}

function buildJsonLd() {
  const en = content.en;

  const address = prune({
    "@type": "PostalAddress",
    streetAddress: real(NAP.streetAddress),
    addressLocality: NAP.addressLocality,
    addressRegion: NAP.addressRegion,
    postalCode: real(NAP.postalCode),
    addressCountry: NAP.addressCountry,
  });

  const clinic = prune({
    "@type": "MedicalClinic",
    "@id": `${SITE_URL}/#clinic`,
    name: NAP.name,
    url: SITE_URL,
    description: en.hero.sub,
    inLanguage: ["en", "es"],
    telephone: real(NAP.phone),
    email: real(NAP.email),
    address,
    sameAs: SOCIAL_SAME_AS.length ? SOCIAL_SAME_AS : undefined,
    areaServed: SERVICE_AREAS.map((name) => ({ "@type": "City", name })),
    medicalSpecialty: "PrimaryCare",
    availableService: SERVICES.map((s) => ({
      "@type": "MedicalProcedure",
      name: en.services.items[s.slug]?.name,
    })),
    founder: { "@id": `${SITE_URL}/#marcus` },
    employee: [
      { "@id": `${SITE_URL}/#marcus` },
      { "@id": `${SITE_URL}/#director` },
    ],
  });

  const marcus = prune({
    "@type": "Person",
    "@id": `${SITE_URL}/#marcus`,
    name: en.providers.marcus.name,
    jobTitle: "Family Nurse Practitioner, Board Certified (FNP-BC)",
    description: real(en.providers.marcus.bio),
    worksFor: { "@id": `${SITE_URL}/#clinic` },
  });

  // Medical Director — collaborating physician (required in TX). Name pending.
  const director = prune({
    "@type": "Physician",
    "@id": `${SITE_URL}/#director`,
    name: real(en.providers.director.name),
    description:
      "Medical Director — collaborating physician providing clinical oversight.",
    worksFor: { "@id": `${SITE_URL}/#clinic` },
  });

  const faqPage = {
    "@type": "FAQPage",
    "@id": `${SITE_URL}/#faq`,
    mainEntity: en.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}/#breadcrumb`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: SITE_URL,
      },
    ],
  };

  return {
    "@context": "https://schema.org",
    "@graph": [clinic, marcus, director, faqPage, breadcrumb],
  };
}

export default function Page() {
  const jsonLd = buildJsonLd();
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SiteShell />
    </>
  );
}
