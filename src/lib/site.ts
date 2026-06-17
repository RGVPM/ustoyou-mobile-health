/**
 * Language-neutral facts about the practice.
 *
 * GROUNDING RULE: do not invent provider names, credentials, NPI, NAP, phone,
 * prices, or reviews. Anything not yet confirmed is a clearly-marked
 * {{TODO: ...}} placeholder so it is obvious before launch.
 */

// {{TODO: confirm the production domain}}
export const SITE_URL = "https://ustoyoumobilehealth.com";

export const NAP = {
  name: "Us To You Mobile Health",
  // {{TODO: business phone number}}
  phone: "{{TODO: phone}}",
  // {{TODO: contact email}}
  email: "{{TODO: email}}",
  // Mobile/in-home practice — confirm whether a physical office address is published.
  streetAddress: "{{TODO: street address}}",
  addressLocality: "San Antonio",
  addressRegion: "TX",
  postalCode: "{{TODO: ZIP}}",
  addressCountry: "US",
  // {{TODO: confirm online-booking URL (Calendly / scheduler)}}
  bookingUrl: "#book",
} as const;

export const INSTAGRAM_HANDLE = "ustoyoumobilehealth";

// Social profiles. Add Facebook here once a confirmed page URL exists.
export type SocialLink = { key: string; label: string; handle?: string; href: string };
export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "instagram",
    label: "Instagram",
    handle: `@${INSTAGRAM_HANDLE}`,
    href: `https://instagram.com/${INSTAGRAM_HANDLE}`,
  },
  // { key: "facebook", label: "Facebook", href: "{{TODO: confirm Facebook page URL}}" },
];

// Confirmed social URLs only, for JSON-LD sameAs (placeholders excluded).
export const SOCIAL_SAME_AS = SOCIAL_LINKS.map((s) => s.href).filter(
  (h) => !h.includes("{{TODO"),
);

// Areas served (in-home visit radius). {{TODO: confirm exact coverage list}}
export const SERVICE_AREAS = [
  "San Antonio",
  "Alamo Heights",
  "Stone Oak",
  "Boerne",
  "Helotes",
  "Schertz",
  "New Braunfels",
  "Converse",
] as const;

export type ServiceMeta = {
  slug: string;
  /** Icon key — see components/icons.tsx */
  icon: string;
  /** Optional monospace clinical/product code shown as a fine annotation. */
  code?: string;
  /** Marks the lead service. */
  lead?: boolean;
  /** Slugs of 2–3 related services for internal linking. */
  related: string[];
  /** True for clinical procedures/therapies → adds a MedicalProcedure node to JSON-LD. */
  isProcedure?: boolean;
  /** Matching /guides/[slug] for a contextual reverse-link, where one exists. */
  guide?: string;
};

// Order matters: primary care (lead) first.
export const SERVICES: ServiceMeta[] = [
  {
    slug: "primary-care",
    icon: "house",
    code: "PRIMARY",
    lead: true,
    related: ["pediatrics", "weight-loss", "b12"],
    guide: "house-call-doctor-vs-nurse-practitioner-san-antonio",
  },
  {
    slug: "weight-loss",
    icon: "leaf",
    code: "GLP-1 / GIP",
    related: ["peptides", "b12", "iv-therapy"],
    isProcedure: true,
    guide: "how-glp1-weight-loss-works",
  },
  {
    slug: "iv-therapy",
    icon: "drop",
    code: "IV",
    related: ["b12", "weight-loss", "peptides"],
    isProcedure: true,
    guide: "iv-therapy-explained",
  },
  {
    slug: "b12",
    icon: "syringe",
    code: "B12",
    related: ["iv-therapy", "weight-loss", "primary-care"],
    isProcedure: true,
    guide: "b12-injections-explained",
  },
  {
    slug: "peptides",
    icon: "molecule",
    code: "PEPTIDE",
    related: ["weight-loss", "iv-therapy", "b12"],
    isProcedure: true,
    guide: "peptide-therapy-explained",
  },
  {
    slug: "sclerotherapy",
    icon: "vein",
    code: "SCLERO",
    related: ["iv-therapy", "primary-care", "weight-loss"],
    isProcedure: true,
  },
  {
    slug: "pediatrics",
    icon: "pediatric",
    code: "PEDS",
    related: ["primary-care", "b12", "iv-therapy"],
    guide: "house-call-doctor-vs-nurse-practitioner-san-antonio",
  },
];

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

export function getService(slug: string): ServiceMeta | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

// Root-relative so links resolve from any route (homepage anchors + the
// /services hub). On the homepage, "/#services"-style anchors still scroll.
export const NAV_ITEMS = [
  { key: "services", href: "/services" },
  { key: "telehealth", href: "/telehealth" },
  { key: "guides", href: "/guides" },
  { key: "serviceAreas", href: "/#service-areas" },
  { key: "pricing", href: "/pricing" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;
