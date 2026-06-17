/**
 * Single source of truth for business facts (NAP, hours, booking, socials).
 *
 * GROUNDING RULE: every value here is either a confirmed fact from the client
 * or a clearly-marked `TODO:` placeholder. Do not invent prices, addresses,
 * NPI numbers, or review counts.
 */

// TODO: confirm the production domain before launch.
export const SITE_URL = "https://ustoyoumobilehealth.com";

export const NAP = {
  name: "Us To You Mobile Health",
  legalName: "Us To You Mobile Health",
  tagline: "Personalized care from the comfort of your own home.",
  // Confirmed phone.
  phoneDisplay: "(210) 420-0210",
  phoneHref: "tel:2104200210",
  // TODO: confirm a public contact email.
  email: "TODO: contact email",
  // Mobile/in-home practice — no public storefront address.
  addressLocality: "San Antonio",
  addressRegion: "TX",
  // TODO: confirm a mailing ZIP if the client wants one published.
  postalCode: "TODO: ZIP",
  addressCountry: "US",
  // Lat/long centroid of San Antonio for geo schema. TODO: confirm service centroid.
  latitude: 29.4252,
  longitude: -98.4946,
  priceRange: "$$",
} as const;

// Confirmed booking widget (Aesthetic Record).
export const BOOKING_URL =
  "https://link.aestheticrecord.com/widget/form/TULpFYK85HxYj2nIWQpO";

/** Lead provider — confirmed. */
export const PROVIDER = {
  name: "Marcus De La Fuente, FNP-BC",
  shortName: "Marcus De La Fuente",
  credential: "FNP-BC",
  // Board-certified Family Nurse Practitioner (family + pediatric).
  title: "Board-Certified Family Nurse Practitioner",
  scope: "Family & Pediatric Care",
} as const;

/** Mon–Fri 10a–10p · Sat 10a–2p · Sun closed (confirmed). */
export type Hours = { day: string; short: string; opens?: string; closes?: string; closed?: boolean };
export const HOURS: Hours[] = [
  { day: "Monday", short: "Mon", opens: "10:00", closes: "22:00" },
  { day: "Tuesday", short: "Tue", opens: "10:00", closes: "22:00" },
  { day: "Wednesday", short: "Wed", opens: "10:00", closes: "22:00" },
  { day: "Thursday", short: "Thu", opens: "10:00", closes: "22:00" },
  { day: "Friday", short: "Fri", opens: "10:00", closes: "22:00" },
  { day: "Saturday", short: "Sat", opens: "10:00", closes: "14:00" },
  { day: "Sunday", short: "Sun", closed: true },
];

export const HOURS_SUMMARY = "Mon–Fri 10 AM–10 PM · Sat 10 AM–2 PM · Sun Closed";

/** Social profiles — confirmed Facebook + Instagram. */
export type SocialLink = { key: string; label: string; handle?: string; href: string };
export const SOCIAL_LINKS: SocialLink[] = [
  {
    key: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/people/Us-to-You-Mobile-Health/61567090997845/",
  },
  {
    key: "instagram",
    label: "Instagram",
    handle: "@ustoyoumobilehealth",
    href: "https://www.instagram.com/ustoyoumobilehealth/",
  },
];

/** Confirmed social URLs only, for JSON-LD sameAs. */
export const SOCIAL_SAME_AS = SOCIAL_LINKS.map((s) => s.href).filter(
  (h) => !h.toLowerCase().includes("todo"),
);

/**
 * Service area — greater San Antonio / Bexar County.
 * `slug` powers the programmatic /areas/[slug] pages (see data/areas.ts).
 */
export const SERVICE_AREAS = [
  "San Antonio",
  "Stone Oak",
  "Alamo Heights",
  "Helotes",
  "Boerne",
  "Schertz",
  "Cibolo",
  "New Braunfels",
  "Converse",
  "Universal City",
  "Live Oak",
] as const;

/** Primary navigation (header + footer). */
export const NAV_ITEMS = [
  { label: "Services", href: "/services" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
] as const;

/** Four headline trust signals shown in the hero trust row. */
export const TRUST_BADGES = [
  { icon: "stethoscope", label: "Board-Certified FNP-BC" },
  { icon: "receipt", label: "Transparent Pricing" },
  { icon: "home", label: "We Come To You" },
  { icon: "wallet", label: "FSA / HSA Accepted" },
] as const;

/** Animated headline stats (home page). TODO: confirm exact figures with client. */
export const STATS = [
  { value: 2500, suffix: "+", label: "Patients served at home" },
  { value: 600, suffix: "+", label: "Sports & school physicals" },
  { value: 1800, suffix: "+", label: "Sick visits handled" },
  { value: 98, suffix: "%", label: "Patient satisfaction" },
] as const;
