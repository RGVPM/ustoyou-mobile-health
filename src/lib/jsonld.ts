import { SITE_URL, NAP, SOCIAL_SAME_AS } from "./site";

/**
 * Helpers to keep JSON-LD valid: {{TODO}} placeholder values are pruned so the
 * schema never ships unconfirmed data, while the same markers stay visible in
 * the rendered page.
 */
export const real = (v: string | undefined): string | undefined =>
  v && !v.includes("{{TODO") ? v : undefined;

export function prune<T extends Record<string, unknown>>(obj: T): T {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined),
  ) as T;
}

export const CLINIC_ID = `${SITE_URL}/#clinic`;

/** Canonical address node, with placeholder fields pruned. */
export function addressNode() {
  return prune({
    "@type": "PostalAddress",
    streetAddress: real(NAP.streetAddress),
    addressLocality: NAP.addressLocality,
    addressRegion: NAP.addressRegion,
    postalCode: real(NAP.postalCode),
    addressCountry: NAP.addressCountry,
  });
}

/**
 * A reusable MedicalClinic reference. `minimal` returns just an @id pointer for
 * use inside `provider` properties; otherwise a self-contained org node.
 */
export function clinicNode({ minimal = false }: { minimal?: boolean } = {}) {
  if (minimal) return { "@id": CLINIC_ID };
  return prune({
    "@type": "MedicalClinic",
    "@id": CLINIC_ID,
    name: NAP.name,
    url: SITE_URL,
    telephone: real(NAP.phone),
    email: real(NAP.email),
    address: addressNode(),
    inLanguage: ["en", "es"],
    sameAs: SOCIAL_SAME_AS.length ? SOCIAL_SAME_AS : undefined,
  });
}
