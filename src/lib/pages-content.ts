/**
 * Bilingual copy for the supporting/launch pages:
 *   /about, /pricing, /contact, and legal stubs (/privacy, /terms,
 *   /telehealth-consent, /refund, /accessibility).
 *
 * /about reuses the homepage providers block (Marcus De La Fuente FNP-BC + Medical Director)
 * via useLang(); this file holds the practice story + page chrome.
 *
 * GROUNDING: never fabricate prices, NPI, credentials, or legal text.
 *  - Prices are {{TODO}} placeholders, never invented.
 *  - Legal bodies are {{TODO: attorney-reviewed legal copy}} — NOT authoritative.
 *  - Marcus De La Fuente is always FNP-BC; collaborating physician is "Medical Director".
 */

import type { Lang } from "./content";

type Para = string;
type PriceRow = { label: string; price: string; note?: string };
type PriceTable = { caption: string; rows: PriceRow[] };
type LegalSection = { heading: string; body: string };

export type AboutContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  lead: string;
  storyHeading: string;
  story: Para[];
  teamHeading: string;
  directorPhotoTodo: string;
  marcusPhotoTodo: string;
};

export type PricingContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  lead: string;
  transparencyNote: string;
  tables: PriceTable[];
  hsaNote: string;
  priceColumn: string;
  serviceColumn: string;
};

export type ContactContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  lead: string;
  phoneLabel: string;
  emailLabel: string;
  hoursLabel: string;
  hours: string;
  areaLabel: string;
  area: string;
  addressNote: string;
  bookHeading: string;
  bookBody: string;
};

export type LegalUI = {
  lastUpdated: string;
  lastUpdatedDisplay: string;
  placeholderNotice: string;
  breadcrumbHome: string;
};

export type LegalPage = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  sections: LegalSection[];
};

// Reused price placeholder — keeps "no invented prices" obvious and consistent.
const TODO_PRICE_EN = "{{TODO: confirm price}}";
const TODO_PRICE_ES = "{{TODO: confirmar precio}}";
const TODO_LEGAL_EN = "{{TODO: attorney-reviewed legal copy}}";
const TODO_LEGAL_ES = "{{TODO: texto legal revisado por un abogado}}";

export const about: Record<Lang, AboutContent> = {
  en: {
    metaTitle: "About Us To You Mobile Health | Bilingual In-Home Care, San Antonio",
    metaDescription:
      "Meet the team behind Us To You Mobile Health — bilingual in-home and virtual care in San Antonio, led by a board-certified Family Nurse Practitioner (FNP-BC) with physician Medical Director oversight.",
    h1: "About Us To You Mobile Health",
    eyebrow: "Our practice",
    lead: "Us To You Mobile Health is a bilingual, in-home and virtual medical practice serving San Antonio and Texas — built around unhurried, relationship-based care delivered where you are.",
    storyHeading: "Why we exist",
    story: [
      "Modern healthcare too often means long waits, short visits, and a waiting room across town. We started Us To You Mobile Health to flip that — bringing attentive, board-certified care into the home and, where appropriate, to the screen.",
      "Our practice is fully bilingual, because clear communication in the language you are most comfortable with is part of safe care. From primary care house calls to medically supervised weight management, we focus on getting to know our patients and following through over time.",
      "Care is delivered by a board-certified Family Nurse Practitioner in collaboration with a physician Medical Director — the oversight required for nurse-practitioner practices in Texas — so you get a consistent provider backed by physician involvement in our clinical standards.",
    ],
    teamHeading: "Your care team",
    marcusPhotoTodo: "photo: pending",
    directorPhotoTodo: "photo: pending",
  },
  es: {
    metaTitle: "Sobre Us To You Mobile Health | Atención bilingüe a domicilio, San Antonio",
    metaDescription:
      "Conoce al equipo detrás de Us To You Mobile Health — atención bilingüe a domicilio y virtual en San Antonio, dirigida por un enfermero practicante familiar certificado (FNP-BC) con supervisión de un médico Director Médico.",
    h1: "Sobre Us To You Mobile Health",
    eyebrow: "Nuestra práctica",
    lead: "Us To You Mobile Health es una práctica médica bilingüe, a domicilio y virtual, que atiende a San Antonio y Texas — construida en torno a una atención sin prisas y basada en la relación, brindada donde estés.",
    storyHeading: "Por qué existimos",
    story: [
      "La atención médica moderna a menudo significa largas esperas, visitas cortas y una sala de espera al otro lado de la ciudad. Creamos Us To You Mobile Health para cambiar eso — llevando atención atenta y certificada al hogar y, cuando es apropiado, a la pantalla.",
      "Nuestra práctica es totalmente bilingüe, porque la comunicación clara en el idioma con el que te sientes más cómodo es parte de una atención segura. Desde visitas de atención primaria a domicilio hasta el control de peso con supervisión médica, nos enfocamos en conocer a nuestros pacientes y dar seguimiento con el tiempo.",
      "La atención la brinda un enfermero practicante familiar certificado en colaboración con un médico Director Médico — la supervisión requerida para las prácticas de enfermeros practicantes en Texas — para que tengas un proveedor constante respaldado por la participación de un médico en nuestros estándares clínicos.",
    ],
    teamHeading: "Tu equipo de atención",
    marcusPhotoTodo: "foto: pendiente",
    directorPhotoTodo: "foto: pendiente",
  },
};

export const pricing: Record<Lang, PricingContent> = {
  en: {
    metaTitle: "Pricing | Us To You Mobile Health (San Antonio & Texas)",
    metaDescription:
      "Transparent, up-front pricing for in-home and virtual care from Us To You Mobile Health — medical visits, tests, medications, weight loss, IV therapy, B12, and peptides. Prices confirmed before any visit.",
    h1: "Transparent pricing",
    eyebrow: "Pricing",
    lead: "We believe in clear, up-front pricing with no surprise bills. Every cost is reviewed with you before a visit is scheduled or anything is prescribed.",
    transparencyNote:
      "The tables below are the framework for our published pricing. Final amounts are confirmed in writing before care begins.",
    tables: [
      {
        caption: "Medical visits",
        rows: [
          { label: "Initial in-home visit", price: TODO_PRICE_EN },
          { label: "Follow-up visit", price: TODO_PRICE_EN },
          { label: "Annual wellness exam", price: TODO_PRICE_EN },
          { label: "Virtual (telehealth) consult", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "Tests",
        rows: [
          { label: "In-home lab draw", price: TODO_PRICE_EN, note: "Lab fees billed separately" },
          { label: "Rapid test (strep / flu / COVID)", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "Medications",
        rows: [
          { label: "Prescribed medications", price: TODO_PRICE_EN, note: "Billed by pharmacy" },
          { label: "In-office / shipped products", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "Medical weight loss",
        rows: [
          { label: "Initial evaluation", price: TODO_PRICE_EN },
          { label: "Monthly program — GLP-1", price: TODO_PRICE_EN },
          { label: "Monthly program — GLP-1/GIP", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "IV therapy",
        rows: [
          { label: "Hydration drip", price: TODO_PRICE_EN },
          { label: "Recovery drip", price: TODO_PRICE_EN },
          { label: "Immune support drip", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "B12 injections",
        rows: [
          { label: "B12 injection", price: TODO_PRICE_EN },
          { label: "B-complex injection", price: TODO_PRICE_EN },
        ],
      },
      {
        caption: "Peptide therapy",
        rows: [
          { label: "Consultation", price: TODO_PRICE_EN },
          { label: "Monthly protocol", price: TODO_PRICE_EN },
        ],
      },
    ],
    hsaNote:
      "Some services may be eligible for HSA or FSA funds. Contact us for a current quote and to confirm what applies to your care.",
    priceColumn: "Price",
    serviceColumn: "Service",
  },
  es: {
    metaTitle: "Precios | Us To You Mobile Health (San Antonio y Texas)",
    metaDescription:
      "Precios transparentes y por adelantado para atención a domicilio y virtual de Us To You Mobile Health — visitas médicas, pruebas, medicamentos, pérdida de peso, terapia IV, B12 y péptidos. Precios confirmados antes de cada visita.",
    h1: "Precios transparentes",
    eyebrow: "Precios",
    lead: "Creemos en precios claros y por adelantado, sin facturas sorpresa. Cada costo se revisa contigo antes de agendar una visita o recetar cualquier cosa.",
    transparencyNote:
      "Las tablas a continuación son el marco de nuestros precios publicados. Los montos finales se confirman por escrito antes de comenzar la atención.",
    tables: [
      {
        caption: "Visitas médicas",
        rows: [
          { label: "Visita inicial a domicilio", price: TODO_PRICE_ES },
          { label: "Visita de seguimiento", price: TODO_PRICE_ES },
          { label: "Examen anual de bienestar", price: TODO_PRICE_ES },
          { label: "Consulta virtual (telesalud)", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Pruebas",
        rows: [
          { label: "Toma de laboratorio a domicilio", price: TODO_PRICE_ES, note: "Tarifas de laboratorio por separado" },
          { label: "Prueba rápida (estreptococo / gripe / COVID)", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Medicamentos",
        rows: [
          { label: "Medicamentos recetados", price: TODO_PRICE_ES, note: "Facturados por la farmacia" },
          { label: "Productos en consulta / enviados", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Pérdida de peso médica",
        rows: [
          { label: "Evaluación inicial", price: TODO_PRICE_ES },
          { label: "Programa mensual — GLP-1", price: TODO_PRICE_ES },
          { label: "Programa mensual — GLP-1/GIP", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Terapia intravenosa",
        rows: [
          { label: "Suero de hidratación", price: TODO_PRICE_ES },
          { label: "Suero de recuperación", price: TODO_PRICE_ES },
          { label: "Suero de apoyo inmunológico", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Inyecciones de B12",
        rows: [
          { label: "Inyección de B12", price: TODO_PRICE_ES },
          { label: "Inyección de complejo B", price: TODO_PRICE_ES },
        ],
      },
      {
        caption: "Terapia con péptidos",
        rows: [
          { label: "Consulta", price: TODO_PRICE_ES },
          { label: "Protocolo mensual", price: TODO_PRICE_ES },
        ],
      },
    ],
    hsaNote:
      "Algunos servicios pueden ser elegibles para fondos de HSA o FSA. Contáctanos para una cotización actual y para confirmar qué aplica a tu atención.",
    priceColumn: "Precio",
    serviceColumn: "Servicio",
  },
};

export const contact: Record<Lang, ContactContent> = {
  en: {
    metaTitle: "Contact Us To You Mobile Health | San Antonio In-Home & Virtual Care",
    metaDescription:
      "Contact Us To You Mobile Health to book bilingual in-home or virtual care in San Antonio and Texas. Phone, email, hours, and online booking.",
    h1: "Contact us",
    eyebrow: "Get in touch",
    lead: "Have a question or ready to book? Reach out and our bilingual team will help you find the right visit.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    hoursLabel: "Hours",
    hours: "{{TODO: confirm business hours}}",
    areaLabel: "Service area",
    area: "San Antonio, TX and surrounding communities (in-home); statewide Texas (telehealth)",
    addressNote:
      "We are a mobile and virtual practice, so visits happen at your location or by secure video. {{TODO: confirm whether a public mailing address is published or kept private}}",
    bookHeading: "Book a visit",
    bookBody: "Schedule an in-home or virtual consultation online in a few minutes.",
  },
  es: {
    metaTitle: "Contacta a Us To You Mobile Health | Atención a domicilio y virtual",
    metaDescription:
      "Contacta a Us To You Mobile Health para reservar atención bilingüe a domicilio o virtual en San Antonio y Texas. Teléfono, correo, horario y reserva en línea.",
    h1: "Contáctanos",
    eyebrow: "Comunícate",
    lead: "¿Tienes una pregunta o estás listo para reservar? Comunícate y nuestro equipo bilingüe te ayudará a encontrar la visita adecuada.",
    phoneLabel: "Teléfono",
    emailLabel: "Correo",
    hoursLabel: "Horario",
    hours: "{{TODO: confirmar horario de atención}}",
    areaLabel: "Área de servicio",
    area: "San Antonio, TX y comunidades cercanas (a domicilio); todo Texas (telesalud)",
    addressNote:
      "Somos una práctica móvil y virtual, así que las visitas ocurren en tu ubicación o por video seguro. {{TODO: confirmar si se publica una dirección postal pública o se mantiene privada}}",
    bookHeading: "Reservar una visita",
    bookBody: "Agenda una consulta a domicilio o virtual en línea en pocos minutos.",
  },
};

export const legalUI: Record<Lang, LegalUI> = {
  en: {
    lastUpdated: "Last updated",
    lastUpdatedDisplay: "{{TODO: effective date}}",
    placeholderNotice:
      "Draft placeholder — this policy is pending review by the practice's compliance and legal counsel and is not yet legally binding. Final, attorney-reviewed text (including HIPAA and telehealth requirements) will replace this before launch.",
    breadcrumbHome: "Home",
  },
  es: {
    lastUpdated: "Última actualización",
    lastUpdatedDisplay: "{{TODO: fecha de vigencia}}",
    placeholderNotice:
      "Borrador provisional — esta política está pendiente de revisión por el equipo de cumplimiento y el asesor legal de la práctica y aún no es legalmente vinculante. El texto final revisado por un abogado (incluidos los requisitos de HIPAA y telesalud) reemplazará esto antes del lanzamiento.",
    breadcrumbHome: "Inicio",
  },
};

export const LEGAL_SLUGS = [
  "privacy",
  "terms",
  "telehealth-consent",
  "refund",
  "accessibility",
] as const;
export type LegalSlug = (typeof LEGAL_SLUGS)[number];

function legalSections(headingsEn: string[]): LegalSection[] {
  return headingsEn.map((heading) => ({ heading, body: TODO_LEGAL_EN }));
}
function legalSectionsEs(headings: string[]): LegalSection[] {
  return headings.map((heading) => ({ heading, body: TODO_LEGAL_ES }));
}

export const legalPages: Record<Lang, Record<LegalSlug, LegalPage>> = {
  en: {
    privacy: {
      metaTitle: "Privacy Policy | Us To You Mobile Health",
      metaDescription:
        "Privacy practices for Us To You Mobile Health, including handling of protected health information (PHI). Draft pending compliance and legal review.",
      h1: "Privacy Policy",
      sections: legalSections([
        "Information we collect",
        "How we use your information",
        "Protected health information (HIPAA)",
        "How we protect your data",
        "Your rights and choices",
        "Contact us about privacy",
      ]),
    },
    terms: {
      metaTitle: "Terms of Service | Us To You Mobile Health",
      metaDescription:
        "The terms governing use of Us To You Mobile Health's website and services. Draft pending compliance and legal review.",
      h1: "Terms of Service",
      sections: legalSections([
        "Use of our services",
        "Not medical advice",
        "Eligibility and Texas residency",
        "Payments and billing",
        "Limitation of liability",
        "Governing law",
      ]),
    },
    "telehealth-consent": {
      metaTitle: "Telehealth Informed Consent | Us To You Mobile Health",
      metaDescription:
        "Informed consent for telehealth services from Us To You Mobile Health, available to Texas residents only. Draft pending compliance and legal review.",
      h1: "Telehealth Informed Consent",
      sections: legalSections([
        "What telehealth is",
        "Potential benefits and risks",
        "Texas licensure and eligibility",
        "Privacy and recording",
        "Consent, withdrawal, and alternatives",
        "Emergencies and limitations",
      ]),
    },
    refund: {
      metaTitle: "Refund & Cancellation Policy | Us To You Mobile Health",
      metaDescription:
        "Refund and cancellation terms for visits, programs, and shipped products. Draft pending compliance and legal review.",
      h1: "Refund & Cancellation Policy",
      sections: legalSections([
        "Consultation and visit fees",
        "Medications and shipped products",
        "Cancellations and rescheduling",
        "How to request a refund",
      ]),
    },
    accessibility: {
      metaTitle: "Accessibility Statement | Us To You Mobile Health",
      metaDescription:
        "Our commitment to digital accessibility and how to request assistance. Draft pending review.",
      h1: "Accessibility Statement",
      sections: legalSections([
        "Our commitment",
        "Standards we work toward (WCAG)",
        "Known limitations",
        "Requesting assistance or reporting an issue",
      ]),
    },
  },
  es: {
    privacy: {
      metaTitle: "Política de Privacidad | Us To You Mobile Health",
      metaDescription:
        "Prácticas de privacidad de Us To You Mobile Health, incluido el manejo de la información de salud protegida (PHI). Borrador pendiente de revisión legal y de cumplimiento.",
      h1: "Política de Privacidad",
      sections: legalSectionsEs([
        "Información que recopilamos",
        "Cómo usamos tu información",
        "Información de salud protegida (HIPAA)",
        "Cómo protegemos tus datos",
        "Tus derechos y opciones",
        "Contáctanos sobre privacidad",
      ]),
    },
    terms: {
      metaTitle: "Términos del Servicio | Us To You Mobile Health",
      metaDescription:
        "Los términos que rigen el uso del sitio web y los servicios de Us To You Mobile Health. Borrador pendiente de revisión legal y de cumplimiento.",
      h1: "Términos del Servicio",
      sections: legalSectionsEs([
        "Uso de nuestros servicios",
        "No es consejo médico",
        "Elegibilidad y residencia en Texas",
        "Pagos y facturación",
        "Limitación de responsabilidad",
        "Ley aplicable",
      ]),
    },
    "telehealth-consent": {
      metaTitle: "Consentimiento Informado de Telesalud | Us To You Mobile Health",
      metaDescription:
        "Consentimiento informado para servicios de telesalud de Us To You Mobile Health, disponible solo para residentes de Texas. Borrador pendiente de revisión legal y de cumplimiento.",
      h1: "Consentimiento Informado de Telesalud",
      sections: legalSectionsEs([
        "Qué es la telesalud",
        "Beneficios y riesgos potenciales",
        "Licencia y elegibilidad en Texas",
        "Privacidad y grabación",
        "Consentimiento, retiro y alternativas",
        "Emergencias y limitaciones",
      ]),
    },
    refund: {
      metaTitle: "Política de Reembolsos y Cancelaciones | Us To You Mobile Health",
      metaDescription:
        "Términos de reembolso y cancelación para visitas, programas y productos enviados. Borrador pendiente de revisión legal y de cumplimiento.",
      h1: "Política de Reembolsos y Cancelaciones",
      sections: legalSectionsEs([
        "Tarifas de consulta y visitas",
        "Medicamentos y productos enviados",
        "Cancelaciones y reprogramaciones",
        "Cómo solicitar un reembolso",
      ]),
    },
    accessibility: {
      metaTitle: "Declaración de Accesibilidad | Us To You Mobile Health",
      metaDescription:
        "Nuestro compromiso con la accesibilidad digital y cómo solicitar asistencia. Borrador pendiente de revisión.",
      h1: "Declaración de Accesibilidad",
      sections: legalSectionsEs([
        "Nuestro compromiso",
        "Estándares hacia los que trabajamos (WCAG)",
        "Limitaciones conocidas",
        "Solicitar asistencia o reportar un problema",
      ]),
    },
  },
};
