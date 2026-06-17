/**
 * Bilingual copy for the telehealth cluster:
 *   /telehealth (hub)
 *   /telehealth/weight-loss (statewide flagship)
 *   /telehealth/weight-loss/[city] (8 Texas metros)
 *
 * YMYL discipline: answer-first, conservative, no efficacy/results guarantees.
 * Marcus De La Fuente is always FNP-BC / board-certified nurse practitioner — never doctor.
 * TELEHEALTH IS TEXAS-ONLY — copy must never imply availability elsewhere.
 *
 * Anti-doorway rule: per-city `intro`, `whyHere`, `faq`, and metadata are
 * genuinely unique. Shared program mechanics (steps, who-qualifies, pricing,
 * why-real-practice, disclaimer) are intentionally common and reference the
 * flagship — they are NOT the differentiated content.
 *
 * {{TODO}} markers (local stats, pharmacy/shipping, pricing) live only in
 * intro/why/pricing bodies — never in `definition` or FAQ answers, which feed
 * JSON-LD and must stay clean (placeholders are pruned from schema anyway).
 */

import type { Lang } from "./content";

type Faq = { q: string; a: string };
type Step = { title: string; body: string };
type Point = { title: string; body: string };

export type TelehealthUI = {
  breadcrumbHome: string;
  breadcrumbTelehealth: string;
  breadcrumbWeightLoss: string;
  texasOnly: string;
  inShort: string;
  howHeading: string;
  howCityIntro: string;
  fullProgramLink: string;
  steps: Step[];
  whoHeading: string;
  whoBody: string;
  whoItems: string[];
  pricingHeading: string;
  pricingBody: string;
  whyHeading: string;
  whyItems: Point[];
  medsHeading: string;
  medsBody: string;
  medsLinkLabel: string;
  faqHeading: string;
  metrosHeading: string;
  metrosBody: string;
  sanAntonioNote: string;
  sanAntonioLinkLabel: string;
  bookVirtual: string;
  weightLossProgramLabel: string;
  telehealthHubLabel: string;
  disclaimerLabel: string;
  disclaimer: string;
  cityH1Prefix: string;
  cityH1Suffix: string;
  cityLinkPrefix: string;
};

export type HubContent = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  definition: string;
  intro: string;
  faq: Faq[];
};

export type FlagshipContent = HubContent;

export type CityContent = {
  metaTitle: string;
  metaDescription: string;
  definition: string;
  intro: string;
  whyHere: string;
  faq: Faq[];
};

export type CityMeta = { slug: string; name: string; related: string[] };

export const CITIES: CityMeta[] = [
  { slug: "houston", name: "Houston", related: ["dallas", "austin", "corpus-christi"] },
  { slug: "dallas", name: "Dallas", related: ["fort-worth", "houston", "austin"] },
  { slug: "austin", name: "Austin", related: ["houston", "dallas", "fort-worth"] },
  { slug: "fort-worth", name: "Fort Worth", related: ["dallas", "austin", "el-paso"] },
  { slug: "el-paso", name: "El Paso", related: ["fort-worth", "austin", "laredo"] },
  { slug: "corpus-christi", name: "Corpus Christi", related: ["mcallen", "laredo", "houston"] },
  { slug: "mcallen", name: "McAllen", related: ["laredo", "corpus-christi", "austin"] },
  { slug: "laredo", name: "Laredo", related: ["mcallen", "corpus-christi", "el-paso"] },
];

export const CITY_SLUGS = CITIES.map((c) => c.slug);
export function getCity(slug: string): CityMeta | undefined {
  return CITIES.find((c) => c.slug === slug);
}

// ===========================================================================
// Shared UI labels + common program content
// ===========================================================================
export const telehealthUI: Record<Lang, TelehealthUI> = {
  en: {
    breadcrumbHome: "Home",
    breadcrumbTelehealth: "Telehealth",
    breadcrumbWeightLoss: "Weight Loss",
    texasOnly: "Texas residents only",
    inShort: "In short",
    howHeading: "How the virtual program works",
    howCityIntro:
      "The program is the same statewide. Here is the short version — see the full details on our Texas weight-loss program page.",
    fullProgramLink: "See the full Texas program",
    steps: [
      {
        title: "Online intake",
        body: "Complete a secure online intake form with your health history, medications, and weight-management goals.",
      },
      {
        title: "Video consult",
        body: "Meet your board-certified nurse practitioner by secure video to discuss your goals, history, and any questions.",
      },
      {
        title: "Provider review",
        body: "Your provider reviews your intake, any labs, and eligibility to decide whether treatment is appropriate and safe for you.",
      },
      {
        title: "Prescription if appropriate",
        body: "If you are a candidate, your provider builds a plan — which may include a GLP-1 or GLP-1/GIP medication — and reviews benefits, risks, alternatives, and transparent pricing.",
      },
      {
        title: "Shipped meds & follow-ups",
        body: "Eligible medications ship to your Texas address, and follow-up visits by video track your progress, tolerance, and any side effects over time.",
      },
    ],
    whoHeading: "Who qualifies?",
    whoBody:
      "Eligibility is always determined by a clinical evaluation — not everyone qualifies. In general, the program may be appropriate for people who:",
    whoItems: [
      "Are adults located in Texas seeking medically supervised weight management",
      "Have a weight-related health goal and are ready to pair medication with lifestyle changes",
      "Complete a clinical evaluation confirming treatment is appropriate",
      "Are not pregnant and do not have conditions that make GLP-1 therapy unsafe",
    ],
    pricingHeading: "Pricing",
    pricingBody:
      "We keep pricing transparent and review the full cost with you before anything is prescribed — no surprise charges. Pricing for the virtual program is the same statewide. {{TODO: confirm current virtual weight-loss pricing}}",
    whyHeading: "Why a real practice beats a faceless online service",
    whyItems: [
      {
        title: "One provider who knows you",
        body: "You see the same board-certified nurse practitioner at every visit, with ongoing follow-up and support — not a rotating queue of anonymous clinicians who never learn your history.",
      },
      {
        title: "Physician Medical Director oversight",
        body: "Care is backed by a collaborating physician Medical Director, the oversight required for nurse-practitioner practices in Texas.",
      },
      {
        title: "A real San Antonio practice",
        body: "We are a local San Antonio practice that also serves you virtually across Texas — not a faceless national website you can never reach.",
      },
      {
        title: "Honest, conservative care",
        body: "We set realistic expectations, screen who is appropriate, and decline treatment when it is not safe — accountability anonymous, high-volume services rarely provide.",
      },
    ],
    medsHeading: "Semaglutide vs. tirzepatide",
    medsBody:
      "Semaglutide (GLP-1) and tirzepatide (GLP-1/GIP) work differently. Our plain-language guide breaks down the mechanisms, administration, side effects, and what to expect — so you can have an informed conversation with your provider.",
    medsLinkLabel: "Read: Semaglutide vs. tirzepatide",
    faqHeading: "Frequently asked questions",
    metrosHeading: "Serving Texas metros",
    metrosBody:
      "Virtual weight-loss care is available to residents statewide. Explore your metro:",
    sanAntonioNote:
      "In San Antonio? We also offer in-home weight-loss care as an alternative to virtual visits.",
    sanAntonioLinkLabel: "In-home weight loss in San Antonio",
    bookVirtual: "Book a virtual consult",
    weightLossProgramLabel: "Texas weight-loss program",
    telehealthHubLabel: "Telehealth",
    disclaimerLabel: "Important",
    disclaimer:
      "This page is general education, not medical advice. Compounded GLP-1 and GLP-1/GIP medications are not FDA-approved, and compounded drugs are not reviewed by the FDA for safety, effectiveness, or quality. Medications are prescribed only after a clinical evaluation, are not appropriate for everyone, and individual results vary. Telehealth services are available to Texas residents only; you must be physically located in Texas at the time of each visit.",
    cityH1Prefix: "Online Weight Loss Consultations in ",
    cityH1Suffix: ", Texas",
    cityLinkPrefix: "Online weight loss in ",
  },
  es: {
    breadcrumbHome: "Inicio",
    breadcrumbTelehealth: "Telesalud",
    breadcrumbWeightLoss: "Pérdida de peso",
    texasOnly: "Solo residentes de Texas",
    inShort: "En resumen",
    howHeading: "Cómo funciona el programa virtual",
    howCityIntro:
      "El programa es el mismo en todo el estado. Aquí está la versión corta — consulta todos los detalles en la página de nuestro programa de pérdida de peso en Texas.",
    fullProgramLink: "Ver el programa completo de Texas",
    steps: [
      {
        title: "Admisión en línea",
        body: "Completa un formulario de admisión en línea seguro con tu historial de salud, medicamentos y objetivos de control de peso.",
      },
      {
        title: "Consulta por video",
        body: "Conoce a tu enfermero practicante certificado por video seguro para conversar tus objetivos, historial y cualquier duda.",
      },
      {
        title: "Revisión del proveedor",
        body: "Tu proveedor revisa tu admisión, cualquier laboratorio y tu elegibilidad para decidir si el tratamiento es apropiado y seguro para ti.",
      },
      {
        title: "Receta si es apropiado",
        body: "Si eres candidato, tu proveedor crea un plan — que puede incluir un medicamento GLP-1 o GLP-1/GIP — y revisa los beneficios, riesgos, alternativas y precios transparentes.",
      },
      {
        title: "Medicamentos enviados y seguimiento",
        body: "Los medicamentos elegibles se envían a tu dirección en Texas, y las visitas de seguimiento por video monitorean tu progreso, tolerancia y cualquier efecto secundario con el tiempo.",
      },
    ],
    whoHeading: "¿Quién califica?",
    whoBody:
      "La elegibilidad siempre la determina una evaluación clínica — no todos califican. En general, el programa puede ser apropiado para personas que:",
    whoItems: [
      "Son adultos ubicados en Texas que buscan control de peso con supervisión médica",
      "Tienen un objetivo de salud relacionado con el peso y están listos para combinar el medicamento con cambios de estilo de vida",
      "Completan una evaluación clínica que confirma que el tratamiento es apropiado",
      "No están embarazadas ni tienen condiciones que hagan insegura la terapia GLP-1",
    ],
    pricingHeading: "Precios",
    pricingBody:
      "Mantenemos precios transparentes y revisamos el costo completo contigo antes de recetar cualquier cosa — sin cargos sorpresa. El precio del programa virtual es el mismo en todo el estado. {{TODO: confirmar el precio actual del programa virtual de pérdida de peso}}",
    whyHeading: "Por qué una práctica real supera a un servicio en línea sin rostro",
    whyItems: [
      {
        title: "Un proveedor que te conoce",
        body: "Ves al mismo enfermero practicante certificado en cada visita, con seguimiento y apoyo continuos — no una fila rotativa de clínicos anónimos que nunca conocen tu historial.",
      },
      {
        title: "Supervisión de un médico Director Médico",
        body: "La atención está respaldada por un médico Director Médico colaborador, la supervisión requerida para las prácticas de enfermeros practicantes en Texas.",
      },
      {
        title: "Una práctica real de San Antonio",
        body: "Somos una práctica local de San Antonio que también te atiende virtualmente en todo Texas — no un sitio web nacional sin rostro al que nunca puedes contactar.",
      },
      {
        title: "Atención honesta y conservadora",
        body: "Establecemos expectativas realistas, evaluamos quién es apropiado y rechazamos el tratamiento cuando no es seguro — una responsabilidad que los servicios anónimos de alto volumen rara vez ofrecen.",
      },
    ],
    medsHeading: "Semaglutida vs. tirzepatida",
    medsBody:
      "La semaglutida (GLP-1) y la tirzepatida (GLP-1/GIP) funcionan de forma diferente. Nuestra guía en lenguaje claro explica los mecanismos, la administración, los efectos secundarios y qué esperar — para que puedas tener una conversación informada con tu proveedor.",
    medsLinkLabel: "Leer: Semaglutida vs. tirzepatida",
    faqHeading: "Preguntas frecuentes",
    metrosHeading: "Atendemos áreas metropolitanas de Texas",
    metrosBody:
      "La atención virtual de pérdida de peso está disponible para residentes de todo el estado. Explora tu área:",
    sanAntonioNote:
      "¿En San Antonio? También ofrecemos atención de pérdida de peso a domicilio como alternativa a las visitas virtuales.",
    sanAntonioLinkLabel: "Pérdida de peso a domicilio en San Antonio",
    bookVirtual: "Reservar consulta virtual",
    weightLossProgramLabel: "Programa de pérdida de peso de Texas",
    telehealthHubLabel: "Telesalud",
    disclaimerLabel: "Importante",
    disclaimer:
      "Esta página es educación general, no consejo médico. Los medicamentos compuestos GLP-1 y GLP-1/GIP no están aprobados por la FDA, y los medicamentos compuestos no son revisados por la FDA en cuanto a seguridad, eficacia o calidad. Los medicamentos se recetan solo después de una evaluación clínica, no son apropiados para todos y los resultados individuales varían. Los servicios de telesalud están disponibles solo para residentes de Texas; debes estar físicamente ubicado en Texas al momento de cada visita.",
    cityH1Prefix: "Consultas de pérdida de peso en línea en ",
    cityH1Suffix: ", Texas",
    cityLinkPrefix: "Pérdida de peso en línea en ",
  },
};

// ===========================================================================
// Hub: /telehealth
// ===========================================================================
export const telehealthHub: Record<Lang, HubContent> = {
  en: {
    metaTitle: "Telehealth in Texas | Virtual Care from Us To You Mobile Health",
    metaDescription:
      "Secure telehealth for Texas residents from a board-certified nurse practitioner — including virtual weight-loss care with GLP-1/GIP options and medications shipped statewide. Texas residents only.",
    h1: "Telehealth across Texas",
    definition:
      "Telehealth is medical care delivered by secure video instead of an in-person visit. Us To You Mobile Health offers telehealth to residents across Texas, led by a board-certified nurse practitioner with physician Medical Director oversight — starting with virtual weight-loss care. Available to Texas residents only.",
    intro:
      "For many Texans, the hardest part of staying on top of their health is simply getting to an appointment. Telehealth removes the drive and the waiting room: you connect with a licensed clinician by secure video from wherever you are in the state, and care comes to you.",
    faq: [
      {
        q: "Who can use your telehealth services?",
        a: "Our telehealth services are available to people physically located in Texas at the time of their visit. Because our clinicians are licensed in Texas, we cannot provide care to residents of other states. You confirm your location when scheduling, and care is delivered by secure video with physician Medical Director oversight.",
      },
      {
        q: "What can telehealth handle?",
        a: "Right now, our telehealth focus is virtual weight-loss care — evaluation, GLP-1/GIP options when appropriate, and follow-up — for Texas residents. Some needs still require an in-person visit; if telehealth is not appropriate for your situation, your nurse practitioner will tell you and recommend next steps.",
      },
      {
        q: "Is a telehealth visit private?",
        a: "Yes. Telehealth visits use secure, private video, and the same confidentiality standards apply as for in-person care. You can take your visit from anywhere private in Texas. Your nurse practitioner explains how the visit works and answers any questions before you begin, so nothing feels unfamiliar.",
      },
    ],
  },
  es: {
    metaTitle: "Telesalud en Texas | Atención virtual de Us To You Mobile Health",
    metaDescription:
      "Telesalud segura para residentes de Texas por un enfermero practicante certificado — incluyendo atención virtual de pérdida de peso con opciones GLP-1/GIP y medicamentos enviados en todo el estado. Solo residentes de Texas.",
    h1: "Telesalud en todo Texas",
    definition:
      "La telesalud es atención médica brindada por video seguro en lugar de una visita en persona. Us To You Mobile Health ofrece telesalud a residentes de todo Texas, dirigida por un enfermero practicante certificado con supervisión de un médico Director Médico — comenzando con atención virtual de pérdida de peso. Disponible solo para residentes de Texas.",
    intro:
      "Para muchos tejanos, la parte más difícil de cuidar su salud es simplemente llegar a una cita. La telesalud elimina el viaje y la sala de espera: te conectas con un clínico con licencia por video seguro desde donde estés en el estado, y la atención llega a ti.",
    faq: [
      {
        q: "¿Quién puede usar sus servicios de telesalud?",
        a: "Nuestros servicios de telesalud están disponibles para personas físicamente ubicadas en Texas al momento de su visita. Como nuestros clínicos tienen licencia en Texas, no podemos atender a residentes de otros estados. Confirmas tu ubicación al agendar, y la atención se brinda por video seguro con supervisión de un médico Director Médico.",
      },
      {
        q: "¿Qué puede atender la telesalud?",
        a: "Por ahora, nuestro enfoque de telesalud es la atención virtual de pérdida de peso — evaluación, opciones GLP-1/GIP cuando es apropiado y seguimiento — para residentes de Texas. Algunas necesidades aún requieren una visita en persona; si la telesalud no es apropiada para tu situación, tu enfermero practicante te lo dirá y recomendará los próximos pasos.",
      },
      {
        q: "¿Es privada una visita de telesalud?",
        a: "Sí. Las visitas de telesalud usan video seguro y privado, y aplican los mismos estándares de confidencialidad que la atención en persona. Puedes tener tu visita desde cualquier lugar privado en Texas. Tu enfermero practicante explica cómo funciona la visita y responde tus dudas antes de comenzar.",
      },
    ],
  },
};

// ===========================================================================
// Flagship: /telehealth/weight-loss
// ===========================================================================
export const weightLossTx: Record<Lang, FlagshipContent> = {
  en: {
    metaTitle: "Online Weight Loss Program in Texas | GLP-1 & GLP-1/GIP (FNP-BC)",
    metaDescription:
      "Virtual, medically supervised weight loss for Texas residents — GLP-1/GIP options evaluated and prescribed by a board-certified nurse practitioner, with medications shipped statewide. Compounded GLP-1 not FDA-approved; results vary.",
    h1: "Online Weight Loss Consultations in Texas",
    definition:
      "Online weight loss consultations in Texas give residents statewide virtual access to medically supervised GLP-1/GIP weight management. A board-certified nurse practitioner evaluates you by telehealth, builds a personalized plan, and — when appropriate — ships eligible medications to your door anywhere in Texas, with ongoing follow-up. Available to Texas residents only.",
    intro:
      "Whether you live in a major metro or a small Texas town, getting consistent, medically supervised weight-management care can be hard — long waits, long drives, and packed schedules all get in the way. Our virtual program removes those barriers by delivering the whole experience online and statewide, from evaluation to follow-up.",
    faq: [
      {
        q: "How does online weight loss work in Texas?",
        a: "You complete a secure intake and meet a board-certified nurse practitioner by video. They review your history and goals, determine whether treatment is appropriate, and, if so, build a plan that may include a GLP-1 or GLP-1/GIP medication shipped to your Texas address. Follow-up visits also happen by video.",
      },
      {
        q: "Can GLP-1 medications be shipped in Texas?",
        a: "When a provider determines a medication is appropriate, eligible prescriptions are shipped to your Texas address through a pharmacy — no clinic pickup. Not everyone qualifies, and treatment begins only after a clinical evaluation. This service is available to Texas residents only, and results vary from person to person.",
      },
      {
        q: "Is this program available outside Texas?",
        a: "No. Our telehealth weight-loss program is available only to people physically located in Texas, because our clinicians are licensed to practice in Texas. If you live in or travel to another state, we are unable to provide care there. You confirm your location each time you schedule a visit.",
      },
      {
        q: "Do I ever need an in-person visit?",
        a: "Often the program runs entirely online, but some situations call for in-person care or labs. If that applies to you, your nurse practitioner will tell you and help arrange next steps. In the San Antonio area, in-home weight-loss visits are also available as an alternative to virtual care.",
      },
      {
        q: "How is this different from a faceless online pill service?",
        a: "You work with the same board-certified nurse practitioner, backed by a physician Medical Director, in a Texas-focused practice. We screen who is appropriate, set realistic expectations, and decline treatment when it is not safe — accountability that anonymous, high-volume services rarely provide.",
      },
    ],
  },
  es: {
    metaTitle: "Programa de pérdida de peso en línea en Texas | GLP-1 y GLP-1/GIP",
    metaDescription:
      "Pérdida de peso virtual con supervisión médica para residentes de Texas — opciones GLP-1/GIP evaluadas y recetadas por un enfermero practicante certificado, con medicamentos enviados en todo el estado. GLP-1 compuesto no aprobado por la FDA; los resultados varían.",
    h1: "Consultas de pérdida de peso en línea en Texas",
    definition:
      "Las consultas de pérdida de peso en línea en Texas dan a los residentes de todo el estado acceso virtual al control de peso GLP-1/GIP con supervisión médica. Un enfermero practicante certificado te evalúa por telesalud, crea un plan personalizado y — cuando es apropiado — envía los medicamentos elegibles a tu puerta en cualquier lugar de Texas, con seguimiento continuo. Disponible solo para residentes de Texas.",
    intro:
      "Ya sea que vivas en una gran metrópoli o en un pueblo pequeño de Texas, recibir atención constante de control de peso con supervisión médica puede ser difícil — las largas esperas, los viajes largos y los horarios ocupados se interponen. Nuestro programa virtual elimina esas barreras al brindar toda la experiencia en línea y en todo el estado, desde la evaluación hasta el seguimiento.",
    faq: [
      {
        q: "¿Cómo funciona la pérdida de peso en línea en Texas?",
        a: "Completas una admisión segura y conoces a un enfermero practicante certificado por video. Revisa tu historial y objetivos, determina si el tratamiento es apropiado y, de ser así, crea un plan que puede incluir un medicamento GLP-1 o GLP-1/GIP enviado a tu dirección en Texas. Las visitas de seguimiento también son por video.",
      },
      {
        q: "¿Se pueden enviar medicamentos GLP-1 en Texas?",
        a: "Cuando un proveedor determina que un medicamento es apropiado, las recetas elegibles se envían a tu dirección en Texas a través de una farmacia — sin recoger en clínica. No todos califican, y el tratamiento comienza solo después de una evaluación clínica. Este servicio está disponible solo para residentes de Texas, y los resultados varían de persona a persona.",
      },
      {
        q: "¿Está disponible este programa fuera de Texas?",
        a: "No. Nuestro programa de pérdida de peso por telesalud está disponible solo para personas físicamente ubicadas en Texas, porque nuestros clínicos tienen licencia para ejercer en Texas. Si vives o viajas a otro estado, no podemos brindar atención allí. Confirmas tu ubicación cada vez que agendas una visita.",
      },
      {
        q: "¿Alguna vez necesito una visita en persona?",
        a: "A menudo el programa funciona totalmente en línea, pero algunas situaciones requieren atención o laboratorios en persona. Si eso aplica a ti, tu enfermero practicante te lo dirá y ayudará a coordinar los próximos pasos. En el área de San Antonio, las visitas de pérdida de peso a domicilio también están disponibles como alternativa a la atención virtual.",
      },
      {
        q: "¿En qué se diferencia de un servicio en línea de pastillas sin rostro?",
        a: "Trabajas con el mismo enfermero practicante certificado, respaldado por un médico Director Médico, en una práctica enfocada en Texas. Evaluamos quién es apropiado, establecemos expectativas realistas y rechazamos el tratamiento cuando no es seguro — una responsabilidad que los servicios anónimos de alto volumen rara vez ofrecen.",
      },
    ],
  },
};

// ===========================================================================
// City pages: /telehealth/weight-loss/[city]  (unique intro/why/FAQ/meta)
// ===========================================================================
const citiesEn: Record<string, CityContent> = {
  houston: {
    metaTitle: "Online Weight Loss in Houston, TX | Virtual GLP-1 Care (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for Houston residents — GLP-1/GIP options from a board-certified nurse practitioner, with medications shipped across the metro. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Houston give Houston-area residents virtual access to a board-certified nurse practitioner for GLP-1/GIP weight management — delivered by telehealth across Texas, with eligible prescriptions shipped to your door. Your visit includes an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "Houston is the largest city in Texas and one of the most spread-out metros in the country, where a single cross-town drive for a 20-minute appointment can eat half a day. Between freeway traffic, parking near the medical center, and packed clinic calendars, getting consistent weight-management care in person is genuinely hard for many Houstonians.",
    whyHere:
      "Virtual care removes the commute entirely. Houston residents meet their nurse practitioner by secure video from home or work, and eligible medications ship directly to their address anywhere in the metro — from the Energy Corridor to Pearland to Kingwood. For busy professionals and families juggling long days, that convenience often decides whether a program gets started at all. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Houston?",
        a: "If it is clinically appropriate, yes. A board-certified nurse practitioner can evaluate Houston residents by telehealth and, when suitable, prescribe GLP-1 medications such as semaglutide, with eligible prescriptions shipped to your address. Not everyone qualifies — eligibility is determined during your visit. Available to Texas residents only; results vary.",
      },
      {
        q: "Do I have to drive to San Antonio for care?",
        a: "No. The weight-management program for Houston patients is fully virtual — your evaluation, plan, and follow-ups happen by secure video, and eligible medications ship to your door. There is no need to travel to San Antonio or anywhere else. You only need to be physically located in Texas for each telehealth visit.",
      },
      {
        q: "How are medications delivered in Houston?",
        a: "When a provider determines a medication is appropriate, eligible prescriptions are shipped to your Houston address through a pharmacy — no clinic pickup required. Your nurse practitioner reviews the instructions with you and monitors your progress through video follow-ups. Shipping details are confirmed during your consultation.",
      },
    ],
  },
  dallas: {
    metaTitle: "Online Weight Loss in Dallas, TX | Virtual GLP-1 Care (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for Dallas residents — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to your door. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Dallas connect Dallas-area residents with a board-certified nurse practitioner for virtual GLP-1/GIP weight management — provided by telehealth across Texas, with eligible prescriptions shipped to your door. Visits include an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "Dallas anchors one of the busiest metro areas in the country, and the pace shows: long workdays, congested tollways, and clinic calendars that book out weeks ahead. For many Dallas residents, the hardest part of weight-management care is not the plan — it is finding time to sit in a waiting room across town.",
    whyHere:
      "A virtual program meets Dallas patients where they already are. Consultations happen by secure video around work and family schedules, and when medication is appropriate, eligible prescriptions ship straight to the home or office — Uptown, Oak Cliff, Far North Dallas, or the suburbs. Less time in traffic usually means better follow-through on a long-term plan. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Dallas?",
        a: "When clinically appropriate, yes. A board-certified nurse practitioner evaluates Dallas residents by telehealth and may prescribe GLP-1 medications such as semaglutide if suitable, with eligible prescriptions shipped to you. Not everyone qualifies; eligibility is decided during your visit. The service is for Texas residents only, and results vary from person to person.",
      },
      {
        q: "Is the whole program virtual for Dallas patients?",
        a: "Yes. Evaluation, your personalized plan, and follow-up visits are all handled by secure video, and eligible medications ship to your Dallas-area address. There is no in-person clinic visit required and no need to travel. You simply need to be located in Texas at the time of each telehealth appointment.",
      },
      {
        q: "How quickly can I start in Dallas?",
        a: "Timing depends on appointment availability and your evaluation, since treatment begins only after a provider confirms it is appropriate. Because everything is virtual, Dallas patients often avoid the weeks-long waits common at in-person clinics. Book a virtual consult to see current availability and next steps.",
      },
    ],
  },
  austin: {
    metaTitle: "Online Weight Loss in Austin, TX | Virtual GLP-1 Care (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for Austin residents — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to your door. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Austin give Austin-area residents virtual access to a board-certified nurse practitioner for GLP-1/GIP weight management — delivered by telehealth across Texas, with eligible prescriptions shipped to your door. Care includes an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "Austin has grown faster than almost any major U.S. city, and its healthcare system has felt the strain — new arrivals often discover that booking even a routine appointment can mean a long wait. For a tech-driven, time-pressed population, the friction of in-person scheduling is a real barrier to consistent care.",
    whyHere:
      "Virtual weight-loss care fits how Austin already lives and works. Patients connect with their nurse practitioner by secure video between meetings or after hours, and eligible medications ship to their door from downtown to Round Rock to Cedar Park. For a city used to doing things online, a fully virtual program removes one more reason to delay starting. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Austin?",
        a: "If appropriate, yes. A board-certified nurse practitioner can evaluate Austin residents by telehealth and prescribe GLP-1 medications such as semaglutide when clinically suitable, with eligible prescriptions shipped to you. Not everyone qualifies — your eligibility is determined at your visit. Available to Texas residents only, and individual results vary.",
      },
      {
        q: "Do I need to live inside Austin city limits?",
        a: "No. The program serves residents across the greater Austin area and all of Texas — from Pflugerville to Dripping Springs — as long as you are physically located in Texas during each telehealth visit. Care is delivered by secure video, and eligible medications ship to your address wherever you are in the metro.",
      },
      {
        q: "How does follow-up work for Austin patients?",
        a: "After your initial evaluation and plan, follow-up visits happen by secure video so your nurse practitioner can monitor progress, tolerance, and any side effects, and adjust the plan over time. Everything stays virtual, so Austin patients do not interrupt their day for in-person checkups. Follow-up frequency is individualized to your needs.",
      },
    ],
  },
  "fort-worth": {
    metaTitle: "Online Weight Loss in Fort Worth, TX | Virtual GLP-1 (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for Fort Worth residents — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped across Tarrant County. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Fort Worth connect Fort Worth-area residents with a board-certified nurse practitioner for virtual GLP-1/GIP weight management — by telehealth across Texas, with eligible prescriptions shipped to your door. Visits include an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "Fort Worth sits on the west side of a sprawling metroplex, and specialty or wellness care can mean a long drive east toward Dallas and back. For West Side, TCU-area, and far-north Fort Worth residents, the distance and traffic alone are enough to push weight-management goals to the back burner.",
    whyHere:
      "A virtual program keeps Fort Worth patients off the highway. Consultations happen by secure video from home, and eligible medications ship directly to addresses across Tarrant County — no cross-metroplex trip required. Keeping care close to home tends to make it easier to stick with a plan for the long term. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Fort Worth?",
        a: "When clinically appropriate, yes. A board-certified nurse practitioner evaluates Fort Worth residents by telehealth and may prescribe GLP-1 medications such as semaglutide if suitable, with eligible prescriptions shipped to you. Not everyone qualifies; eligibility is determined at your visit. The service is for Texas residents only, and results vary.",
      },
      {
        q: "Do I have to drive to Dallas or San Antonio?",
        a: "No. The program for Fort Worth patients is entirely virtual — your evaluation, plan, and follow-ups are handled by secure video, and eligible medications ship to your door. There is no need to drive across the metroplex to Dallas or down to San Antonio. You only need to be located in Texas for each visit.",
      },
      {
        q: "How are medications shipped to Fort Worth?",
        a: "If a provider determines a medication is appropriate, eligible prescriptions are shipped to your Fort Worth-area address through a pharmacy, with no clinic pickup. Your nurse practitioner explains how to use them and monitors your progress at video follow-ups. Exact shipping timing is confirmed during your consultation.",
      },
    ],
  },
  "el-paso": {
    metaTitle: "Online Weight Loss in El Paso, TX | Virtual GLP-1 Care (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for El Paso residents — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to far West Texas. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in El Paso give El Paso-area residents virtual access to a board-certified nurse practitioner for GLP-1/GIP weight management — delivered by telehealth across Texas, with eligible prescriptions shipped to your door. Care includes an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "El Paso sits in far West Texas, hundreds of miles from the state's other major metros and geographically closer to New Mexico than to Dallas or Houston. That isolation can limit local access to certain specialty and wellness services, and traveling elsewhere in Texas for routine care simply is not practical for most residents.",
    whyHere:
      "This is exactly where telehealth earns its place. El Paso patients connect with a Texas-licensed nurse practitioner by secure video without leaving the city, and eligible medications ship directly to their door. Distance stops being a barrier — the same statewide program is available in El Paso as in any other Texas metro. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in El Paso?",
        a: "If clinically appropriate, yes. A board-certified nurse practitioner can evaluate El Paso residents by telehealth and prescribe GLP-1 medications such as semaglutide when suitable, with eligible prescriptions shipped to you. Not everyone qualifies — eligibility is determined at your visit. This service is available to Texas residents only, and results vary.",
      },
      {
        q: "Is virtual care reliable from a city as remote as El Paso?",
        a: "Yes. Because the program is fully telehealth-based, your distance from the rest of Texas makes no difference — care is delivered by secure video, and eligible medications ship to your El Paso address. As long as you are physically in Texas during each visit, you receive the same program available across the state.",
      },
      {
        q: "Do I need to travel for appointments?",
        a: "No. El Paso patients never need to travel — your evaluation, personalized plan, and follow-up visits all happen by secure video from home, and eligible medications are shipped to you. Avoiding long-distance travel for care is one of the main reasons telehealth fits far West Texas so well.",
      },
    ],
  },
  "corpus-christi": {
    metaTitle: "Online Weight Loss in Corpus Christi, TX | Virtual GLP-1 (FNP-BC)",
    metaDescription:
      "Virtual weight-loss consultations for Corpus Christi and the Coastal Bend — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to your door. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Corpus Christi connect Corpus Christi-area residents with a board-certified nurse practitioner for virtual GLP-1/GIP weight management — by telehealth across Texas, with eligible prescriptions shipped to your door. Visits include an evaluation, a personalized plan, and follow-up. Available to Texas residents only.",
    intro:
      "Corpus Christi anchors the Texas Coastal Bend, a region more spread out than the state's big inland metros, where residents in surrounding towns may drive a long way for specialty or wellness care. Local options for medically supervised weight management can be limited, and appointments are not always easy to come by.",
    whyHere:
      "Virtual care widens access for the whole Coastal Bend. Corpus Christi patients meet their nurse practitioner by secure video without a drive into the city, and eligible medications ship to their door — whether they are on Padre Island, in Flour Bluff, or in a smaller town nearby. Statewide telehealth brings the same program to the coast that is available in Houston or Dallas. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Corpus Christi?",
        a: "When clinically appropriate, yes. A board-certified nurse practitioner evaluates Corpus Christi residents by telehealth and may prescribe GLP-1 medications such as semaglutide if suitable, with eligible prescriptions shipped to you. Not everyone qualifies; eligibility is decided at your visit. Available to Texas residents only, and results vary by person.",
      },
      {
        q: "Does this serve towns around Corpus Christi too?",
        a: "Yes. The program serves the broader Coastal Bend and all of Texas, so residents of towns around Corpus Christi can use it as easily as those in the city. Care is delivered by secure video and eligible medications ship to your address — you just need to be physically located in Texas for each telehealth visit.",
      },
      {
        q: "How are medications delivered to Corpus Christi?",
        a: "If a provider determines a medication is appropriate, eligible prescriptions ship to your Corpus Christi-area address through a pharmacy, with no clinic pickup needed. Your nurse practitioner reviews how to use them and tracks your progress at video follow-ups. Shipping timing is confirmed during your consultation.",
      },
    ],
  },
  mcallen: {
    metaTitle: "Online Weight Loss in McAllen, TX | Bilingual Virtual GLP-1 Care",
    metaDescription:
      "Bilingual virtual weight-loss consultations for McAllen and the Rio Grande Valley — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to your door. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in McAllen give McAllen-area residents virtual access to a board-certified nurse practitioner for GLP-1/GIP weight management — delivered by telehealth across Texas, in English or Spanish, with eligible prescriptions shipped to your door. Care includes an evaluation, a plan, and follow-up. Available to Texas residents only.",
    intro:
      "McAllen sits at the heart of the Rio Grande Valley, a fast-growing, largely bilingual border region where many communities are underserved by specialty and wellness care. For Valley residents, finding medically supervised weight management — especially with a provider who speaks Spanish — is not always straightforward.",
    whyHere:
      "A bilingual virtual program is a strong fit for the Valley. McAllen patients connect with their nurse practitioner by secure video in English or Spanish, and eligible medications ship to their door — from McAllen to Edinburg to Mission. Telehealth brings statewide weight-management care to a region where local access has historically been limited. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in McAllen?",
        a: "If clinically appropriate, yes. A board-certified nurse practitioner can evaluate McAllen residents by telehealth — in English or Spanish — and prescribe GLP-1 medications such as semaglutide when suitable, with eligible prescriptions shipped to you. Not everyone qualifies; eligibility is determined at your visit. Available to Texas residents only, and results vary.",
      },
      {
        q: "Is the program available in Spanish?",
        a: "Yes. The entire program is bilingual — McAllen patients can complete their evaluation, plan, and follow-up visits in English or Spanish, whichever they prefer. Clear communication is part of safe care, so your nurse practitioner makes sure you fully understand your options and instructions in your preferred language.",
      },
      {
        q: "Do I need to travel out of the Valley for care?",
        a: "No. McAllen and Rio Grande Valley patients never need to leave the region — your evaluation, plan, and follow-ups happen by secure video, and eligible medications ship to your door. There is no drive to San Antonio or elsewhere. You only need to be physically located in Texas during each telehealth visit.",
      },
    ],
  },
  laredo: {
    metaTitle: "Online Weight Loss in Laredo, TX | Bilingual Virtual GLP-1 Care",
    metaDescription:
      "Bilingual virtual weight-loss consultations for Laredo — GLP-1/GIP options from a board-certified nurse practitioner, medications shipped to your door. Texas residents only; results vary.",
    definition:
      "Online weight loss consultations in Laredo connect Laredo-area residents with a board-certified nurse practitioner for virtual GLP-1/GIP weight management — by telehealth across Texas, in English or Spanish, with eligible prescriptions shipped to your door. Visits include an evaluation, a plan, and follow-up. Available to Texas residents only.",
    intro:
      "Laredo sits on the Rio Grande in South Texas, a predominantly bilingual border city set well apart from the state's larger metros. Like much of the border region, it can have fewer local options for specialty and medically supervised wellness care, and the nearest big-city alternatives are a long drive away.",
    whyHere:
      "Statewide bilingual telehealth closes that gap. Laredo patients meet their nurse practitioner by secure video in English or Spanish, with eligible medications shipped straight to their door — no long drive to San Antonio required. Distance and limited local options stop being obstacles to starting a supervised weight-management plan. {{TODO: cite local stat}}",
    faq: [
      {
        q: "Can I get semaglutide online in Laredo?",
        a: "When clinically appropriate, yes. A board-certified nurse practitioner evaluates Laredo residents by telehealth — in English or Spanish — and may prescribe GLP-1 medications such as semaglutide if suitable, with eligible prescriptions shipped to you. Not everyone qualifies; eligibility is decided at your visit. Available to Texas residents only, and results vary.",
      },
      {
        q: "Is the program offered in Spanish for Laredo patients?",
        a: "Yes. Care is fully bilingual, so Laredo patients can complete their evaluation, personalized plan, and follow-up visits in English or Spanish. Making sure you clearly understand your options and instructions in your preferred language is part of providing safe, effective care.",
      },
      {
        q: "Do I have to drive to San Antonio?",
        a: "No. Laredo patients receive care entirely by secure video, and eligible medications ship to your door, so there is no need to make the long drive to San Antonio or anywhere else. You simply need to be physically located in Texas at the time of each telehealth appointment.",
      },
    ],
  },
};

const citiesEs: Record<string, CityContent> = {
  houston: {
    metaTitle: "Pérdida de peso en línea en Houston, TX | GLP-1 virtual (FNP-BC)",
    metaDescription:
      "Consultas virtuales de pérdida de peso para residentes de Houston — opciones GLP-1/GIP de un enfermero practicante certificado, con medicamentos enviados en toda el área. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Houston dan a los residentes del área de Houston acceso virtual a un enfermero practicante certificado para el control de peso GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. Tu visita incluye una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Houston es la ciudad más grande de Texas y una de las metrópolis más extensas del país, donde un solo viaje de un lado a otro para una cita de 20 minutos puede consumir media jornada. Entre el tráfico de autopistas, el estacionamiento cerca del centro médico y los calendarios saturados, recibir atención constante de control de peso en persona es realmente difícil para muchos habitantes de Houston.",
    whyHere:
      "La atención virtual elimina el traslado por completo. Los residentes de Houston conocen a su enfermero practicante por video seguro desde casa o el trabajo, y los medicamentos elegibles se envían directo a su dirección en cualquier parte del área — del Energy Corridor a Pearland a Kingwood. Para profesionales y familias ocupadas, esa comodidad a menudo decide si un programa siquiera comienza. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Houston?",
        a: "Si es clínicamente apropiado, sí. Un enfermero practicante certificado puede evaluar a los residentes de Houston por telesalud y, cuando es adecuado, recetar medicamentos GLP-1 como semaglutida, con recetas elegibles enviadas a tu dirección. No todos califican — la elegibilidad se determina en tu visita. Disponible solo para residentes de Texas; los resultados varían.",
      },
      {
        q: "¿Tengo que ir a San Antonio para recibir atención?",
        a: "No. El programa de control de peso para pacientes de Houston es totalmente virtual — tu evaluación, plan y seguimientos se hacen por video seguro, y los medicamentos elegibles se envían a tu puerta. No hay necesidad de viajar a San Antonio ni a ningún otro lugar. Solo necesitas estar físicamente ubicado en Texas para cada visita de telesalud.",
      },
      {
        q: "¿Cómo se entregan los medicamentos en Houston?",
        a: "Cuando un proveedor determina que un medicamento es apropiado, las recetas elegibles se envían a tu dirección de Houston a través de una farmacia — sin recoger en clínica. Tu enfermero practicante revisa las instrucciones contigo y monitorea tu progreso en seguimientos por video. Los detalles de envío se confirman durante tu consulta.",
      },
    ],
  },
  dallas: {
    metaTitle: "Pérdida de peso en línea en Dallas, TX | GLP-1 virtual (FNP-BC)",
    metaDescription:
      "Consultas virtuales de pérdida de peso para residentes de Dallas — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados a tu puerta. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Dallas conectan a los residentes del área de Dallas con un enfermero practicante certificado para el control de peso virtual GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. Las visitas incluyen una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Dallas ancla una de las áreas metropolitanas más activas del país, y el ritmo se nota: jornadas largas, autopistas de peaje congestionadas y calendarios de clínica que se llenan con semanas de anticipación. Para muchos residentes de Dallas, la parte más difícil de la atención de control de peso no es el plan — es encontrar tiempo para sentarse en una sala de espera al otro lado de la ciudad.",
    whyHere:
      "Un programa virtual encuentra a los pacientes de Dallas donde ya están. Las consultas se hacen por video seguro según los horarios de trabajo y familia, y cuando el medicamento es apropiado, las recetas elegibles se envían directo a la casa u oficina — Uptown, Oak Cliff, Far North Dallas o los suburbios. Menos tiempo en el tráfico suele significar mejor constancia en un plan a largo plazo. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Dallas?",
        a: "Cuando es clínicamente apropiado, sí. Un enfermero practicante certificado evalúa a los residentes de Dallas por telesalud y puede recetar medicamentos GLP-1 como semaglutida si es adecuado, con recetas elegibles enviadas a ti. No todos califican; la elegibilidad se decide en tu visita. El servicio es solo para residentes de Texas, y los resultados varían de persona a persona.",
      },
      {
        q: "¿Es totalmente virtual el programa para pacientes de Dallas?",
        a: "Sí. La evaluación, tu plan personalizado y las visitas de seguimiento se manejan por video seguro, y los medicamentos elegibles se envían a tu dirección del área de Dallas. No se requiere visita en persona ni viajar. Simplemente necesitas estar ubicado en Texas al momento de cada cita de telesalud.",
      },
      {
        q: "¿Qué tan rápido puedo empezar en Dallas?",
        a: "El tiempo depende de la disponibilidad de citas y de tu evaluación, ya que el tratamiento comienza solo después de que un proveedor confirme que es apropiado. Como todo es virtual, los pacientes de Dallas a menudo evitan las esperas de semanas comunes en las clínicas presenciales. Reserva una consulta virtual para ver la disponibilidad actual.",
      },
    ],
  },
  austin: {
    metaTitle: "Pérdida de peso en línea en Austin, TX | GLP-1 virtual (FNP-BC)",
    metaDescription:
      "Consultas virtuales de pérdida de peso para residentes de Austin — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados a tu puerta. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Austin dan a los residentes del área de Austin acceso virtual a un enfermero practicante certificado para el control de peso GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. La atención incluye una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Austin ha crecido más rápido que casi cualquier ciudad importante de EE. UU., y su sistema de salud ha sentido la presión — los recién llegados a menudo descubren que agendar incluso una cita de rutina puede significar una larga espera. Para una población impulsada por la tecnología y con poco tiempo, la fricción de agendar en persona es una barrera real para la atención constante.",
    whyHere:
      "La atención virtual de pérdida de peso encaja con cómo Austin ya vive y trabaja. Los pacientes se conectan con su enfermero practicante por video seguro entre reuniones o fuera de horario, y los medicamentos elegibles se envían a su puerta del centro a Round Rock a Cedar Park. Para una ciudad acostumbrada a hacer las cosas en línea, un programa totalmente virtual elimina una razón más para posponer. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Austin?",
        a: "Si es apropiado, sí. Un enfermero practicante certificado puede evaluar a los residentes de Austin por telesalud y recetar medicamentos GLP-1 como semaglutida cuando es clínicamente adecuado, con recetas elegibles enviadas a ti. No todos califican — tu elegibilidad se determina en tu visita. Disponible solo para residentes de Texas, y los resultados individuales varían.",
      },
      {
        q: "¿Necesito vivir dentro de los límites de la ciudad de Austin?",
        a: "No. El programa atiende a residentes de toda el área metropolitana de Austin y de todo Texas — de Pflugerville a Dripping Springs — siempre que estés físicamente ubicado en Texas durante cada visita de telesalud. La atención se brinda por video seguro, y los medicamentos elegibles se envían a tu dirección donde estés en el área.",
      },
      {
        q: "¿Cómo funciona el seguimiento para los pacientes de Austin?",
        a: "Después de tu evaluación inicial y tu plan, las visitas de seguimiento se hacen por video seguro para que tu enfermero practicante monitoree el progreso, la tolerancia y cualquier efecto secundario, y ajuste el plan con el tiempo. Todo se mantiene virtual, así que los pacientes de Austin no interrumpen su día para chequeos en persona. La frecuencia se individualiza.",
      },
    ],
  },
  "fort-worth": {
    metaTitle: "Pérdida de peso en línea en Fort Worth, TX | GLP-1 virtual",
    metaDescription:
      "Consultas virtuales de pérdida de peso para residentes de Fort Worth — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados en el condado de Tarrant. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Fort Worth conectan a los residentes del área de Fort Worth con un enfermero practicante certificado para el control de peso virtual GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. Las visitas incluyen una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Fort Worth se ubica en el lado oeste de un extenso metroplex, y la atención de especialidad o bienestar puede significar un largo viaje al este hacia Dallas y de regreso. Para los residentes del West Side, el área de TCU y el extremo norte de Fort Worth, la distancia y el tráfico por sí solos bastan para dejar los objetivos de control de peso en segundo plano.",
    whyHere:
      "Un programa virtual mantiene a los pacientes de Fort Worth fuera de la autopista. Las consultas se hacen por video seguro desde casa, y los medicamentos elegibles se envían directo a direcciones en todo el condado de Tarrant — sin viajar por el metroplex. Mantener la atención cerca de casa suele facilitar la constancia con un plan a largo plazo. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Fort Worth?",
        a: "Cuando es clínicamente apropiado, sí. Un enfermero practicante certificado evalúa a los residentes de Fort Worth por telesalud y puede recetar medicamentos GLP-1 como semaglutida si es adecuado, con recetas elegibles enviadas a ti. No todos califican; la elegibilidad se determina en tu visita. El servicio es solo para residentes de Texas, y los resultados varían.",
      },
      {
        q: "¿Tengo que ir a Dallas o San Antonio?",
        a: "No. El programa para pacientes de Fort Worth es totalmente virtual — tu evaluación, plan y seguimientos se manejan por video seguro, y los medicamentos elegibles se envían a tu puerta. No hay necesidad de cruzar el metroplex hacia Dallas ni bajar a San Antonio. Solo necesitas estar ubicado en Texas para cada visita.",
      },
      {
        q: "¿Cómo se envían los medicamentos a Fort Worth?",
        a: "Si un proveedor determina que un medicamento es apropiado, las recetas elegibles se envían a tu dirección del área de Fort Worth a través de una farmacia, sin recoger en clínica. Tu enfermero practicante explica cómo usarlos y monitorea tu progreso en seguimientos por video. El tiempo exacto de envío se confirma durante tu consulta.",
      },
    ],
  },
  "el-paso": {
    metaTitle: "Pérdida de peso en línea en El Paso, TX | GLP-1 virtual (FNP-BC)",
    metaDescription:
      "Consultas virtuales de pérdida de peso para residentes de El Paso — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados al oeste de Texas. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en El Paso dan a los residentes del área de El Paso acceso virtual a un enfermero practicante certificado para el control de peso GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. La atención incluye una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "El Paso se ubica en el extremo oeste de Texas, a cientos de millas de las otras grandes metrópolis del estado y geográficamente más cerca de Nuevo México que de Dallas o Houston. Ese aislamiento puede limitar el acceso local a ciertos servicios de especialidad y bienestar, y viajar a otra parte de Texas para atención de rutina simplemente no es práctico para la mayoría.",
    whyHere:
      "Aquí es exactamente donde la telesalud demuestra su valor. Los pacientes de El Paso se conectan con un enfermero practicante con licencia en Texas por video seguro sin salir de la ciudad, y los medicamentos elegibles se envían directo a su puerta. La distancia deja de ser una barrera — el mismo programa estatal está disponible en El Paso como en cualquier otra metrópoli de Texas. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en El Paso?",
        a: "Si es clínicamente apropiado, sí. Un enfermero practicante certificado puede evaluar a los residentes de El Paso por telesalud y recetar medicamentos GLP-1 como semaglutida cuando es adecuado, con recetas elegibles enviadas a ti. No todos califican — la elegibilidad se determina en tu visita. Este servicio está disponible solo para residentes de Texas, y los resultados varían.",
      },
      {
        q: "¿Es confiable la atención virtual desde una ciudad tan remota como El Paso?",
        a: "Sí. Como el programa es totalmente por telesalud, tu distancia del resto de Texas no hace diferencia — la atención se brinda por video seguro, y los medicamentos elegibles se envían a tu dirección de El Paso. Mientras estés físicamente en Texas durante cada visita, recibes el mismo programa disponible en todo el estado.",
      },
      {
        q: "¿Necesito viajar para las citas?",
        a: "No. Los pacientes de El Paso nunca necesitan viajar — tu evaluación, plan personalizado y visitas de seguimiento se hacen por video seguro desde casa, y los medicamentos elegibles se te envían. Evitar viajes de larga distancia para la atención es una de las principales razones por las que la telesalud encaja tan bien en el extremo oeste de Texas.",
      },
    ],
  },
  "corpus-christi": {
    metaTitle: "Pérdida de peso en línea en Corpus Christi, TX | GLP-1 virtual",
    metaDescription:
      "Consultas virtuales de pérdida de peso para Corpus Christi y el Coastal Bend — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados a tu puerta. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Corpus Christi conectan a los residentes del área de Corpus Christi con un enfermero practicante certificado para el control de peso virtual GLP-1/GIP — por telesalud en todo Texas, con recetas elegibles enviadas a tu puerta. Las visitas incluyen una evaluación, un plan personalizado y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Corpus Christi ancla el Coastal Bend de Texas, una región más extensa que las grandes metrópolis del interior del estado, donde los residentes de pueblos cercanos pueden conducir un largo trecho para atención de especialidad o bienestar. Las opciones locales de control de peso con supervisión médica pueden ser limitadas, y las citas no siempre son fáciles de conseguir.",
    whyHere:
      "La atención virtual amplía el acceso para todo el Coastal Bend. Los pacientes de Corpus Christi conocen a su enfermero practicante por video seguro sin conducir a la ciudad, y los medicamentos elegibles se envían a su puerta — ya estén en Padre Island, en Flour Bluff o en un pueblo cercano. La telesalud estatal lleva a la costa el mismo programa disponible en Houston o Dallas. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Corpus Christi?",
        a: "Cuando es clínicamente apropiado, sí. Un enfermero practicante certificado evalúa a los residentes de Corpus Christi por telesalud y puede recetar medicamentos GLP-1 como semaglutida si es adecuado, con recetas elegibles enviadas a ti. No todos califican; la elegibilidad se decide en tu visita. Disponible solo para residentes de Texas, y los resultados varían según la persona.",
      },
      {
        q: "¿Esto atiende también a pueblos alrededor de Corpus Christi?",
        a: "Sí. El programa atiende al Coastal Bend en general y a todo Texas, así que los residentes de pueblos alrededor de Corpus Christi pueden usarlo tan fácilmente como los de la ciudad. La atención se brinda por video seguro y los medicamentos elegibles se envían a tu dirección — solo necesitas estar físicamente ubicado en Texas para cada visita de telesalud.",
      },
      {
        q: "¿Cómo se entregan los medicamentos a Corpus Christi?",
        a: "Si un proveedor determina que un medicamento es apropiado, las recetas elegibles se envían a tu dirección del área de Corpus Christi a través de una farmacia, sin necesidad de recoger en clínica. Tu enfermero practicante revisa cómo usarlos y sigue tu progreso en seguimientos por video. El tiempo de envío se confirma durante tu consulta.",
      },
    ],
  },
  mcallen: {
    metaTitle: "Pérdida de peso en línea en McAllen, TX | GLP-1 virtual bilingüe",
    metaDescription:
      "Consultas virtuales bilingües de pérdida de peso para McAllen y el Valle del Río Grande — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados a tu puerta. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en McAllen dan a los residentes del área de McAllen acceso virtual a un enfermero practicante certificado para el control de peso GLP-1/GIP — por telesalud en todo Texas, en inglés o español, con recetas elegibles enviadas a tu puerta. La atención incluye una evaluación, un plan y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "McAllen se ubica en el corazón del Valle del Río Grande, una región fronteriza de rápido crecimiento y en gran parte bilingüe, donde muchas comunidades están desatendidas en cuanto a atención de especialidad y bienestar. Para los residentes del Valle, encontrar control de peso con supervisión médica — especialmente con un proveedor que hable español — no siempre es sencillo.",
    whyHere:
      "Un programa virtual bilingüe encaja muy bien con el Valle. Los pacientes de McAllen se conectan con su enfermero practicante por video seguro en inglés o español, y los medicamentos elegibles se envían a su puerta — de McAllen a Edinburg a Mission. La telesalud lleva la atención estatal de control de peso a una región donde el acceso local históricamente ha sido limitado. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en McAllen?",
        a: "Si es clínicamente apropiado, sí. Un enfermero practicante certificado puede evaluar a los residentes de McAllen por telesalud — en inglés o español — y recetar medicamentos GLP-1 como semaglutida cuando es adecuado, con recetas elegibles enviadas a ti. No todos califican; la elegibilidad se determina en tu visita. Disponible solo para residentes de Texas, y los resultados varían.",
      },
      {
        q: "¿Está disponible el programa en español?",
        a: "Sí. Todo el programa es bilingüe — los pacientes de McAllen pueden completar su evaluación, plan y visitas de seguimiento en inglés o español, según prefieran. La comunicación clara es parte de una atención segura, así que tu enfermero practicante se asegura de que entiendas por completo tus opciones e instrucciones en tu idioma preferido.",
      },
      {
        q: "¿Necesito viajar fuera del Valle para recibir atención?",
        a: "No. Los pacientes de McAllen y del Valle del Río Grande nunca necesitan salir de la región — tu evaluación, plan y seguimientos se hacen por video seguro, y los medicamentos elegibles se envían a tu puerta. No hay viaje a San Antonio ni a otro lugar. Solo necesitas estar físicamente ubicado en Texas durante cada visita de telesalud.",
      },
    ],
  },
  laredo: {
    metaTitle: "Pérdida de peso en línea en Laredo, TX | GLP-1 virtual bilingüe",
    metaDescription:
      "Consultas virtuales bilingües de pérdida de peso para Laredo — opciones GLP-1/GIP de un enfermero practicante certificado, medicamentos enviados a tu puerta. Solo residentes de Texas; los resultados varían.",
    definition:
      "Las consultas de pérdida de peso en línea en Laredo conectan a los residentes del área de Laredo con un enfermero practicante certificado para el control de peso virtual GLP-1/GIP — por telesalud en todo Texas, en inglés o español, con recetas elegibles enviadas a tu puerta. Las visitas incluyen una evaluación, un plan y seguimiento. Disponible solo para residentes de Texas.",
    intro:
      "Laredo se ubica sobre el Río Grande en el sur de Texas, una ciudad fronteriza predominantemente bilingüe y bastante apartada de las metrópolis más grandes del estado. Como gran parte de la región fronteriza, puede tener menos opciones locales de atención de especialidad y bienestar con supervisión médica, y las alternativas en las grandes ciudades más cercanas están a un largo viaje.",
    whyHere:
      "La telesalud bilingüe estatal cierra esa brecha. Los pacientes de Laredo conocen a su enfermero practicante por video seguro en inglés o español, con los medicamentos elegibles enviados directo a su puerta — sin el largo viaje a San Antonio. La distancia y las opciones locales limitadas dejan de ser obstáculos para iniciar un plan de control de peso supervisado. {{TODO: cite local stat}}",
    faq: [
      {
        q: "¿Puedo obtener semaglutida en línea en Laredo?",
        a: "Cuando es clínicamente apropiado, sí. Un enfermero practicante certificado evalúa a los residentes de Laredo por telesalud — en inglés o español — y puede recetar medicamentos GLP-1 como semaglutida si es adecuado, con recetas elegibles enviadas a ti. No todos califican; la elegibilidad se decide en tu visita. Disponible solo para residentes de Texas, y los resultados varían.",
      },
      {
        q: "¿Se ofrece el programa en español para los pacientes de Laredo?",
        a: "Sí. La atención es totalmente bilingüe, así que los pacientes de Laredo pueden completar su evaluación, plan personalizado y visitas de seguimiento en inglés o español. Asegurarnos de que entiendas claramente tus opciones e instrucciones en tu idioma preferido es parte de brindar una atención segura y eficaz.",
      },
      {
        q: "¿Tengo que ir a San Antonio?",
        a: "No. Los pacientes de Laredo reciben atención totalmente por video seguro, y los medicamentos elegibles se envían a tu puerta, así que no hay necesidad de hacer el largo viaje a San Antonio ni a ningún otro lugar. Simplemente necesitas estar físicamente ubicado en Texas al momento de cada cita de telesalud.",
      },
    ],
  },
};

export const cityContent: Record<Lang, Record<string, CityContent>> = {
  en: citiesEn,
  es: citiesEs,
};
