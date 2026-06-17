/**
 * Bilingual copy for the /services hub and each /services/[slug] page.
 *
 * Kept separate from content.ts (homepage dict) to avoid bloat. Service detail
 * pages also reuse the homepage dictionary (provider bios, finalCta, footer)
 * via useLang(); this file holds only the service-specific copy plus shared
 * section labels.
 *
 * YMYL discipline: answer-first, conservative, no guarantees, no fabricated
 * data. Marcus De La Fuente is always FNP-BC / board-certified nurse practitioner — never
 * "doctor", "physician", or "MD". {{TODO}} marks anything unconfirmed; those
 * markers are kept OUT of FAQ answer text so structured data stays clean.
 */

import type { Lang } from "./content";

type Step = { title: string; body: string };
type Faq = { q: string; a: string };
type InfoList = { heading: string; items: string[] };
type ComparisonTable = {
  caption: string;
  columnHeaders: string[];
  rows: { label: string; cells: string[] }[];
  footnote?: string;
};

export type ServicePage = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Definition-first AEO payload, 40–60 words. */
  definition: string;
  whatItIs: string;
  whoFor: string[];
  list?: InfoList;
  table?: ComparisonTable;
  /** Conservative, provider-reviewed disclaimer (may contain {{TODO}}). */
  disclaimer?: string;
  faq: Faq[];
};

export type ServiceUI = {
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubH1: string;
  hubLead: string;
  breadcrumbHome: string;
  breadcrumbServices: string;
  inShort: string;
  whatItIs: string;
  whoItsFor: string;
  howItWorks: string;
  steps: [Step, Step, Step];
  pricing: string;
  pricingBody: string;
  yourProvider: string;
  providerBody: string;
  faqHeading: string;
  relatedHeading: string;
  allServices: string;
  viewService: string;
  importantNote: string;
  relatedGuideLabel: string;
};

export const serviceUI: Record<Lang, ServiceUI> = {
  en: {
    hubMetaTitle: "In-Home Medical Services in San Antonio",
    hubMetaDescription:
      "Bilingual in-home medical services in San Antonio, TX — primary care house calls, medical weight loss, IV therapy, B12 injections, peptide therapy, sclerotherapy, and pediatric house calls from a board-certified nurse practitioner.",
    hubH1: "In-home medical services in San Antonio",
    hubLead:
      "From everyday primary care to focused wellness therapies, every service below is delivered in your home across San Antonio — by a board-certified nurse practitioner (FNP-BC), with physician Medical Director oversight.",
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    inShort: "In short",
    whatItIs: "What it is",
    whoItsFor: "Who it's for",
    howItWorks: "How the at-home visit works",
    steps: [
      {
        title: "Consult",
        body: "Tell us what you need by phone or online. We review your history and goals and confirm the right visit for you.",
      },
      {
        title: "Plan",
        body: "Your nurse practitioner builds a personalized plan and a transparent quote, reviewed with you before anything is scheduled.",
      },
      {
        title: "At-home visit",
        body: "We arrive at your door, on time, and provide unhurried care in the comfort and privacy of your own home.",
      },
    ],
    pricing: "Pricing",
    pricingBody:
      "We keep pricing transparent and review the full cost with you before any visit is scheduled — no surprise bills. Contact us for a current quote, including whether HSA or FSA funds may apply. {{TODO: confirm current pricing for this service}}",
    yourProvider: "Your provider",
    providerBody:
      "Every visit is delivered by Marcus De La Fuente, a board-certified Family Nurse Practitioner (FNP-BC), in collaboration with our physician Medical Director — the oversight required for nurse-practitioner practices in Texas.",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related services",
    allServices: "All services",
    viewService: "View service",
    importantNote: "Please note",
    relatedGuideLabel: "Related reading",
  },
  es: {
    hubMetaTitle: "Servicios médicos a domicilio en San Antonio",
    hubMetaDescription:
      "Servicios médicos bilingües a domicilio en San Antonio, TX — atención primaria, pérdida de peso médica, terapia intravenosa, inyecciones de B12, terapia con péptidos, escleroterapia y visitas pediátricas, por un enfermero practicante certificado.",
    hubH1: "Servicios médicos a domicilio en San Antonio",
    hubLead:
      "Desde la atención primaria diaria hasta terapias de bienestar específicas, cada servicio se brinda en tu hogar en San Antonio — por un enfermero practicante certificado (FNP-BC), con supervisión de un médico Director Médico.",
    breadcrumbHome: "Inicio",
    breadcrumbServices: "Servicios",
    inShort: "En resumen",
    whatItIs: "Qué es",
    whoItsFor: "Para quién es",
    howItWorks: "Cómo funciona la visita a domicilio",
    steps: [
      {
        title: "Consulta",
        body: "Cuéntanos qué necesitas por teléfono o en línea. Revisamos tu historial y objetivos y confirmamos la visita adecuada para ti.",
      },
      {
        title: "Plan",
        body: "Tu enfermero practicante crea un plan personalizado y un presupuesto transparente, revisado contigo antes de agendar.",
      },
      {
        title: "Visita a domicilio",
        body: "Llegamos a tu puerta, puntuales, y brindamos atención sin prisas en la comodidad y privacidad de tu hogar.",
      },
    ],
    pricing: "Precios",
    pricingBody:
      "Mantenemos precios transparentes y revisamos el costo completo contigo antes de agendar cualquier visita — sin facturas sorpresa. Contáctanos para una cotización actual, incluyendo si se pueden aplicar fondos de HSA o FSA. {{TODO: confirmar el precio actual de este servicio}}",
    yourProvider: "Tu proveedor",
    providerBody:
      "Cada visita la brinda Marcus De La Fuente, un enfermero practicante familiar certificado (FNP-BC), en colaboración con nuestro médico Director Médico — la supervisión requerida para las prácticas de enfermeros practicantes en Texas.",
    faqHeading: "Preguntas frecuentes",
    relatedHeading: "Servicios relacionados",
    allServices: "Todos los servicios",
    viewService: "Ver servicio",
    importantNote: "Importante",
    relatedGuideLabel: "Lecturas relacionadas",
  },
};

// ===========================================================================
// EN service pages
// ===========================================================================
const en: Record<string, ServicePage> = {
  "primary-care": {
    metaTitle: "In-Home Primary Care in San Antonio | House Calls (FNP-BC)",
    metaDescription:
      "In-home primary care in San Antonio from a board-certified nurse practitioner. Annual exams, sick visits, chronic-condition management, and lab draws — delivered at home, in English and Spanish.",
    h1: "In-home primary care in San Antonio",
    definition:
      "In-home primary care is comprehensive everyday medical care — annual exams, sick visits, and chronic-condition management — delivered at your home instead of a clinic. In San Antonio, Us To You Mobile Health brings a board-certified nurse practitioner to your door for unhurried visits, lab draws, and ongoing care for the whole family.",
    whatItIs:
      "Primary care is your medical home base: the clinician who knows your history, manages ongoing conditions, coordinates your care, and is your first call when something feels off. We deliver that relationship in your living room — preventive checkups, acute illnesses, medication management, basic in-home labs, and referrals when specialty care is needed.",
    whoFor: [
      "Busy households that want care without the commute or waiting room",
      "Older adults and anyone for whom leaving home is difficult",
      "People managing chronic conditions like hypertension, diabetes, or high cholesterol",
      "Families who prefer one trusted provider for everyone",
    ],
    faq: [
      {
        q: "What does in-home primary care include?",
        a: "In-home primary care includes annual wellness exams, sick visits, management of chronic conditions, medication reviews, and basic point-of-care lab draws. Your nurse practitioner also coordinates referrals to specialists when needed. In short, most of what a primary-care office provides is delivered in the comfort of your San Antonio home.",
      },
      {
        q: "Can a nurse practitioner be my primary care provider?",
        a: "Yes. A board-certified nurse practitioner can serve as your primary care provider — diagnosing illnesses, ordering and interpreting labs, and prescribing medications. At Us To You Mobile Health, Marcus De La Fuente (FNP-BC) provides this care in collaboration with a physician Medical Director, as required for nurse-practitioner practices in Texas.",
      },
      {
        q: "Do you treat chronic conditions like diabetes or high blood pressure?",
        a: "Yes. We manage common chronic conditions such as hypertension, type 2 diabetes, high cholesterol, and thyroid disorders. Care includes monitoring, medication adjustments, lab work, and lifestyle guidance over time — with the continuity of seeing the same provider at each in-home visit across San Antonio.",
      },
      {
        q: "Is in-home care a replacement for emergency care?",
        a: "No. In-home primary care is for routine, preventive, and non-emergency needs. For chest pain, difficulty breathing, stroke symptoms, severe injury, or any life-threatening situation, call 911 or go to the nearest emergency room. We can help coordinate follow-up care after an emergency visit.",
      },
    ],
  },

  "weight-loss": {
    metaTitle: "Medical Weight Loss in San Antonio | GLP-1 & GLP-1/GIP at Home",
    metaDescription:
      "Physician-overseen medical weight loss in San Antonio, delivered at home. GLP-1 and GLP-1/GIP options evaluated, prescribed, and monitored by a board-certified nurse practitioner. Provider-reviewed; results vary.",
    h1: "Medical weight loss in San Antonio",
    definition:
      "Medical weight loss is a physician-overseen program that uses prescription medications — such as GLP-1 and GLP-1/GIP therapies — alongside lifestyle coaching to support healthy, sustained weight reduction. In San Antonio, Us To You Mobile Health delivers this care at home, with evaluation, prescribing, and follow-up from a board-certified nurse practitioner.",
    whatItIs:
      "Medical weight loss pairs evidence-based medication with practical coaching on nutrition, movement, and habits. After a clinical evaluation, your nurse practitioner determines whether a GLP-1 (such as semaglutide) or dual GLP-1/GIP (such as tirzepatide) medication is appropriate, then monitors your progress, dose, and tolerance through regular in-home or virtual follow-ups.",
    whoFor: [
      "Adults with a weight-related health goal who want clinical guidance, not fads",
      "People who have struggled to lose weight through diet and exercise alone",
      "Those who prefer private, in-home care over a clinic setting",
      "Patients willing to pair medication with sustainable lifestyle changes",
    ],
    table: {
      caption: "Semaglutide vs. tirzepatide at a glance",
      columnHeaders: ["", "Semaglutide (GLP-1)", "Tirzepatide (GLP-1/GIP)"],
      rows: [
        {
          label: "Drug class",
          cells: [
            "GLP-1 receptor agonist",
            "Dual GLP-1 and GIP receptor agonist",
          ],
        },
        {
          label: "How it works",
          cells: [
            "Mimics the GLP-1 hormone to curb appetite and slow gastric emptying",
            "Acts on two gut hormones (GLP-1 and GIP) to curb appetite and support metabolism",
          ],
        },
        {
          label: "Typical schedule",
          cells: ["Once-weekly injection", "Once-weekly injection"],
        },
        {
          label: "Common side effects",
          cells: [
            "Nausea, constipation, or diarrhea — usually early and dose-related",
            "Nausea, constipation, or diarrhea — usually early and dose-related",
          ],
        },
        {
          label: "Which is right for you",
          cells: [
            "Determined by clinical evaluation and provider judgment",
            "Determined by clinical evaluation and provider judgment",
          ],
        },
      ],
      footnote:
        "For general education only — not medical advice. Your provider determines whether any medication is appropriate for you.",
    },
    disclaimer:
      "Compounded GLP-1 and GLP-1/GIP medications are not FDA-approved, and compounded drugs are not reviewed by the FDA for safety, effectiveness, or quality. These medications are prescribed only after a clinical evaluation, are not appropriate for everyone, and individual results vary. All treatment is provider-reviewed. {{TODO: confirm which medications and pharmacies the practice uses}}",
    faq: [
      {
        q: "What is medical weight loss?",
        a: "Medical weight loss is a clinically supervised program that combines prescription medication, when appropriate, with nutrition and lifestyle coaching. A board-certified nurse practitioner evaluates your health, determines whether treatment is suitable, and monitors your progress. At Us To You Mobile Health, the entire program is delivered at home in San Antonio.",
      },
      {
        q: "What is the difference between semaglutide and tirzepatide?",
        a: "Semaglutide is a GLP-1 receptor agonist, while tirzepatide acts on two hormones — GLP-1 and GIP. Both are once-weekly injections that reduce appetite. Tirzepatide's dual action may offer additional metabolic effects for some patients. Your provider determines which, if either, is appropriate after a clinical evaluation.",
      },
      {
        q: "Are these weight-loss medications safe?",
        a: "These medications are prescribed only after a clinical evaluation and are not appropriate for everyone; compounded versions are not FDA-approved. Common side effects include nausea and digestive changes, usually mild and dose-related. Your nurse practitioner reviews your history, monitors you closely, and adjusts the plan to prioritize safety.",
      },
      {
        q: "Do I qualify for a GLP-1 program?",
        a: "Eligibility depends on your medical history, current health, and goals — not everyone qualifies. During your evaluation, your nurse practitioner reviews your conditions, medications, and labs to decide whether treatment is appropriate. If it isn't, we'll discuss safe, effective alternatives to help you reach your goals.",
      },
      {
        q: "How is the program delivered at home?",
        a: "After an in-home or virtual evaluation, your provider creates a plan and arranges any prescribed medication. Follow-up visits to review progress, dosing, and tolerance happen in your San Antonio home or by telehealth — whichever is more convenient — so you never need to sit in a waiting room.",
      },
    ],
  },

  "iv-therapy": {
    metaTitle: "Mobile IV Therapy in San Antonio | In-Home Drips (FNP-BC)",
    metaDescription:
      "Mobile IV therapy in San Antonio, delivered at home. Hydration, recovery, and wellness drips placed and monitored by a board-certified nurse practitioner. Benefits described conservatively; not a treatment for medical conditions.",
    h1: "Mobile IV therapy in San Antonio",
    definition:
      "Mobile IV therapy delivers fluids, vitamins, and nutrients directly into the bloodstream through an IV, administered in your home. In San Antonio, Us To You Mobile Health offers in-home drips for hydration, recovery, energy, and immune support — placed and monitored by a board-certified nurse practitioner, with no clinic visit required.",
    whatItIs:
      "IV therapy infuses a tailored blend of saline, electrolytes, vitamins, and minerals for faster absorption than oral supplements. After a brief health review, your nurse practitioner selects an appropriate drip, places the IV, and monitors you throughout. Sessions typically take about 30–60 minutes in the comfort of your own home.",
    whoFor: [
      "People recovering from dehydration, travel, or strenuous activity",
      "Anyone seeking convenient hydration or vitamin support at home",
      "Those who prefer in-home care over a drip bar or clinic",
      "Patients cleared by their provider for IV hydration",
    ],
    list: {
      heading: "Common drips",
      items: [
        "Hydration — saline and electrolytes to rehydrate and refresh",
        "Recovery — fluids with B-complex and minerals after exertion or travel",
        "Immune support — vitamin C, zinc, and B vitamins",
        "Energy — B-complex and B12 blends",
        "{{TODO: confirm the practice's exact IV menu and ingredients}}",
      ],
    },
    disclaimer:
      "IV therapy supports hydration and wellness; it is not a treatment for medical conditions and is not a substitute for primary care. Benefits described are general and not guaranteed — individual experiences vary. IV therapy is provided only after a health review and is not appropriate for everyone.",
    faq: [
      {
        q: "What is mobile IV therapy?",
        a: "Mobile IV therapy is intravenous hydration and nutrient infusion delivered at your location instead of a clinic. A board-certified nurse practitioner reviews your health, places the IV, and monitors the session. In San Antonio, Us To You Mobile Health brings drips for hydration, recovery, and wellness directly to your home.",
      },
      {
        q: "What's in an IV drip?",
        a: "A typical drip contains sterile saline and electrolytes, often combined with B vitamins, vitamin C, or minerals depending on your goals. Your nurse practitioner selects the blend after a brief health review, and walks you through exactly what's included before your session begins, so there are no surprises.",
      },
      {
        q: "How long does a session take, and does it hurt?",
        a: "Most in-home IV sessions take about 30 to 60 minutes, including setup and monitoring. You'll feel a brief pinch when the IV is placed, similar to a routine blood draw, after which it's generally comfortable. You can relax, read, or rest at home while the infusion runs.",
      },
      {
        q: "Is IV therapy safe for everyone?",
        a: "No. IV therapy is not appropriate for everyone — certain heart, kidney, or other conditions can make it unsafe. That's why a board-certified nurse practitioner reviews your health history first. IV therapy supports hydration and wellness; it does not treat or cure medical conditions and isn't a substitute for primary care.",
      },
    ],
  },

  b12: {
    metaTitle: "B12 Injections in San Antonio | At-Home Vitamin B12 (FNP-BC)",
    metaDescription:
      "At-home vitamin B12 injections in San Antonio from a board-certified nurse practitioner. Quick standalone visit or add-on to other care. Benefits described conservatively; most helpful when B12 is low.",
    h1: "B12 injections in San Antonio",
    definition:
      "A B12 injection is a shot of vitamin B12 (cobalamin) given to support energy, metabolism, and nervous-system health, especially when levels are low. In San Antonio, Us To You Mobile Health delivers B12 injections at home — administered by a board-certified nurse practitioner as a quick standalone visit or an add-on to other care.",
    whatItIs:
      "Vitamin B12 is essential for red blood cell formation, nerve function, and energy metabolism. Some people — including older adults, those on plant-based diets, or with absorption issues — may have low levels. A B12 injection delivers the vitamin directly, bypassing the digestive tract. Your nurse practitioner can advise whether testing or treatment makes sense.",
    whoFor: [
      "People with diagnosed or suspected low B12 levels",
      "Older adults and those following plant-based diets",
      "Anyone advised by a provider to supplement B12",
      "Patients wanting a quick, convenient at-home injection",
    ],
    list: {
      heading: "Common injections",
      items: [
        "Vitamin B12 (cobalamin)",
        "B-complex blends",
        "{{TODO: confirm the practice's full injection menu (e.g., lipotropic / MIC)}}",
      ],
    },
    disclaimer:
      "B12 injections support general wellness and are most beneficial for people with low B12 levels. Benefits are not guaranteed and individual results vary. Injections are provided after a health review and are not a substitute for diagnosing or treating an underlying condition.",
    faq: [
      {
        q: "What are B12 injections used for?",
        a: "B12 injections supply vitamin B12 directly to support energy metabolism, red blood cell production, and nerve health. They're most helpful for people with low B12 levels due to age, diet, or absorption problems. In San Antonio, Us To You Mobile Health administers them at home after a brief health review.",
      },
      {
        q: "How often should I get a B12 injection?",
        a: "Frequency depends on your B12 levels and the reason for supplementing — some people benefit from weekly injections initially, others monthly or as needed. Your nurse practitioner recommends a schedule based on your history and, when appropriate, lab results. There's no one-size-fits-all answer, so the plan is individualized.",
      },
      {
        q: "Will a B12 injection give me more energy?",
        a: "If your fatigue is related to low B12, correcting the deficiency may help energy and well-being. If your levels are already normal, added B12 is unlikely to boost energy. Benefits vary by person and aren't guaranteed. Your provider can help determine whether low B12 is contributing to how you feel.",
      },
      {
        q: "Are B12 injections safe?",
        a: "Vitamin B12 is water-soluble and generally well tolerated, with excess amounts cleared by the body. Side effects are uncommon and usually mild, such as soreness at the injection site. A board-certified nurse practitioner reviews your history first to confirm injections are appropriate before administering them at home.",
      },
    ],
  },

  peptides: {
    metaTitle: "Peptide Therapy in San Antonio | Provider-Evaluated, At Home",
    metaDescription:
      "Conservative, provider-evaluated peptide therapy in San Antonio, delivered at home by a board-certified nurse practitioner. Many peptides are not FDA-approved; treatment follows a clinical evaluation and results vary.",
    h1: "Peptide therapy in San Antonio",
    definition:
      "Peptide therapy uses short chains of amino acids, prescribed by a clinician, to support specific wellness goals such as recovery and overall vitality. In San Antonio, Us To You Mobile Health offers provider-evaluated peptide protocols delivered at home, with prescribing and monitoring by a board-certified nurse practitioner after a clinical assessment.",
    whatItIs:
      "Peptides are naturally occurring molecules that act as signals in the body. In a clinical setting, select peptides may be used to support goals like tissue recovery and general wellness. Because this is an evolving area, we take a conservative, evidence-informed approach: treatment follows a thorough evaluation and is monitored over time.",
    whoFor: [
      "Adults exploring wellness and recovery support under clinical supervision",
      "People who want a provider-evaluated, monitored approach",
      "Those who prefer private, in-home care",
      "Patients comfortable with conservative, evidence-informed protocols",
    ],
    disclaimer:
      "Many peptide products are not FDA-approved, and evidence for some uses is limited or still emerging. Peptide therapy is prescribed only after a clinical evaluation, is not appropriate for everyone, and individual results vary. We make no claims to treat, cure, or prevent any disease. All protocols are provider-reviewed. {{TODO: confirm which peptides the practice offers}}",
    faq: [
      {
        q: "What is peptide therapy?",
        a: "Peptide therapy uses specific amino-acid chains, prescribed by a clinician, to support targeted wellness goals such as recovery. After a clinical evaluation, a board-certified nurse practitioner determines whether a protocol is appropriate and monitors your response. At Us To You Mobile Health, peptide therapy is delivered conservatively and at home in San Antonio.",
      },
      {
        q: "Are peptides FDA-approved?",
        a: "Many peptide products are not FDA-approved, and the evidence behind some uses is still emerging. We take a conservative approach, recommend treatment only after evaluation, and are transparent about what is and isn't well established. Your nurse practitioner explains the current evidence and any limitations before you begin a protocol.",
      },
      {
        q: "Who is a candidate for peptide therapy?",
        a: "Candidacy depends on your health history, goals, and current medications, and not everyone qualifies. Peptide therapy is not appropriate during pregnancy or with certain conditions. During your evaluation, your provider reviews your situation and recommends a protocol only if it is suitable for you — otherwise, safer alternatives are discussed.",
      },
      {
        q: "What results can I expect?",
        a: "Results vary from person to person, and no specific outcome is guaranteed. Because evidence for some peptides is limited, we set realistic expectations and monitor your response over time. Your nurse practitioner focuses on safety, adjusts the plan as needed, and is honest about what the current evidence does and doesn't support.",
      },
    ],
  },

  sclerotherapy: {
    metaTitle: "Sclerotherapy in San Antonio | In-Home Spider Vein Treatment",
    metaDescription:
      "In-home sclerotherapy for spider veins and small varicose veins in San Antonio, performed by a board-certified nurse practitioner. Minimally invasive, little downtime; results vary and multiple sessions may be needed.",
    h1: "Sclerotherapy in San Antonio",
    definition:
      "Sclerotherapy is a minimally invasive treatment for spider veins and small varicose veins, in which a solution is injected into the vein to make it fade over time. In San Antonio, Us To You Mobile Health offers in-home sclerotherapy performed by a board-certified nurse practitioner, with no clinic visit and little downtime.",
    whatItIs:
      "During sclerotherapy, a fine needle delivers a sclerosing solution into the targeted vein, which gradually collapses and is reabsorbed by the body, fading from view. It's commonly used for cosmetic spider veins on the legs. Treatment is quick, and most people resume normal activities the same day, often wearing compression afterward.",
    whoFor: [
      "Adults bothered by spider veins or small surface varicose veins",
      "People wanting a quick, minimally invasive cosmetic treatment",
      "Those who prefer the privacy of an in-home visit",
      "Patients cleared by a provider — not for pregnancy or certain conditions",
    ],
    disclaimer:
      "Sclerotherapy is generally used for cosmetic spider and small varicose veins; it is not a treatment for underlying venous disease, which may require evaluation by a vein specialist. Multiple sessions are sometimes needed, results vary, and not everyone is a candidate. A provider evaluation determines suitability.",
    faq: [
      {
        q: "What is sclerotherapy?",
        a: "Sclerotherapy is a minimally invasive procedure that treats spider veins and small varicose veins. A solution injected into the vein causes it to collapse and fade gradually as the body reabsorbs it. At Us To You Mobile Health, a board-certified nurse practitioner performs sclerotherapy in your San Antonio home.",
      },
      {
        q: "Does sclerotherapy hurt?",
        a: "Most people feel only minor discomfort — a small pinch and occasional mild stinging as the solution is injected through a fine needle. The treatment is brief, and numbing is generally not needed. Any soreness or bruising afterward is usually mild and fades within days to a couple of weeks.",
      },
      {
        q: "How many sessions will I need?",
        a: "It varies. Some spider veins fade after a single session, while others need two or more treatments spaced a few weeks apart for the best result. During your evaluation, your provider estimates how many sessions your specific veins may require and sets realistic expectations for fading over time.",
      },
      {
        q: "What is recovery like?",
        a: "Recovery is typically easy — most people return to normal activities the same day. Your provider may recommend wearing compression stockings and walking regularly while avoiding strenuous exercise and sun exposure on the area for a short period. Treated veins fade gradually over several weeks as they're reabsorbed.",
      },
      {
        q: "Is sclerotherapy safe for everyone?",
        a: "No. Sclerotherapy isn't recommended during pregnancy or for people with certain conditions or a history of blood clots. It treats surface veins cosmetically and doesn't address underlying venous disease. A board-certified nurse practitioner reviews your history first to confirm the treatment is appropriate before performing it at home.",
      },
    ],
  },

  pediatrics: {
    metaTitle: "Pediatric House Calls in San Antonio | In-Home Child Care",
    metaDescription:
      "Pediatric house calls in San Antonio — well-child checks and sick visits at home from a board-certified family nurse practitioner, with physician Medical Director oversight. A calmer experience, no waiting room.",
    h1: "Pediatric house calls in San Antonio",
    definition:
      "Pediatric house calls bring children's medical care — well-child checks and sick visits — into your home instead of a clinic waiting room. In San Antonio, Us To You Mobile Health offers gentle, convenient in-home pediatric care from a board-certified family nurse practitioner, with physician Medical Director oversight, for a calmer experience for kids and parents.",
    whatItIs:
      "Pediatric house calls cover routine well-child visits, growth and development checks, common illnesses, and parent guidance — all in the familiar comfort of home. For children, that means no crowded waiting room and less anxiety; for parents, it means unhurried time with a provider who can focus on your child and your questions.",
    whoFor: [
      "Families who want children seen at home, without the waiting room",
      "Parents of children who find clinics stressful",
      "Households juggling work, siblings, and tight schedules",
      "Anyone seeking continuity with one trusted provider",
    ],
    disclaimer:
      "In-home pediatric care covers routine and non-emergency needs; it does not replace emergency care or, where needed, a pediatric specialist. For a high fever in a young infant, difficulty breathing, severe symptoms, or any emergency, call 911 or go to the nearest emergency room. {{TODO: confirm pediatric age range served and vaccine availability}}",
    faq: [
      {
        q: "What do pediatric house calls include?",
        a: "Pediatric house calls include well-child checkups, growth and development monitoring, sick visits for common illnesses, and guidance for parents — delivered at home. Our board-certified family nurse practitioner provides this care with physician Medical Director oversight. In San Antonio, it means attentive, unhurried visits without the clinic waiting room.",
      },
      {
        q: "What ages do you care for?",
        a: "As a family practice, we care for children across a range of ages alongside adults, supporting continuity for the whole household. Specific ages and which visits are appropriate at home are confirmed during scheduling, so reach out with your child's age and we'll let you know what we can provide in your home.",
      },
      {
        q: "Can my child get a school or sports physical at home?",
        a: "Yes. In-home visits are a convenient way to complete routine well-child exams and school or sports physicals. Your provider performs the exam, reviews growth and history, and completes the required forms. Scheduling at home means no waiting room and a relaxed setting for your child to be examined.",
      },
      {
        q: "When should I choose the ER instead of a house call?",
        a: "Choose emergency care for any serious or life-threatening symptom — trouble breathing, a high fever in a very young infant, severe dehydration, a serious injury, or a child who is difficult to wake. In those cases, call 911 or go to the nearest ER. House calls are for routine, non-emergency needs.",
      },
    ],
  },
};

// ===========================================================================
// ES service pages
// ===========================================================================
const es: Record<string, ServicePage> = {
  "primary-care": {
    metaTitle: "Atención primaria a domicilio en San Antonio | Visitas (FNP-BC)",
    metaDescription:
      "Atención primaria a domicilio en San Antonio por un enfermero practicante certificado. Exámenes anuales, consultas por enfermedad, manejo de condiciones crónicas y laboratorios — en casa, en inglés y español.",
    h1: "Atención primaria a domicilio en San Antonio",
    definition:
      "La atención primaria a domicilio es la atención médica integral del día a día — exámenes anuales, consultas por enfermedad y manejo de condiciones crónicas — brindada en tu hogar en lugar de una clínica. En San Antonio, Us To You Mobile Health lleva a tu puerta un enfermero practicante certificado para visitas sin prisas y atención continua para toda la familia.",
    whatItIs:
      "La atención primaria es tu base médica: el profesional que conoce tu historial, maneja tus condiciones, coordina tu cuidado y es tu primera llamada cuando algo no anda bien. Llevamos esa relación a tu sala — chequeos preventivos, enfermedades agudas, manejo de medicamentos, laboratorios básicos en casa y referencias cuando se necesita un especialista.",
    whoFor: [
      "Hogares ocupados que quieren atención sin el viaje ni la sala de espera",
      "Adultos mayores y cualquier persona a quien le cueste salir de casa",
      "Personas con condiciones crónicas como hipertensión, diabetes o colesterol alto",
      "Familias que prefieren un solo proveedor de confianza para todos",
    ],
    faq: [
      {
        q: "¿Qué incluye la atención primaria a domicilio?",
        a: "La atención primaria a domicilio incluye exámenes anuales de bienestar, consultas por enfermedad, manejo de condiciones crónicas, revisión de medicamentos y laboratorios básicos en el lugar. Tu enfermero practicante también coordina referencias a especialistas cuando es necesario. En resumen, gran parte de lo que ofrece un consultorio se brinda en tu hogar en San Antonio.",
      },
      {
        q: "¿Un enfermero practicante puede ser mi proveedor de atención primaria?",
        a: "Sí. Un enfermero practicante certificado puede ser tu proveedor de atención primaria — diagnosticando enfermedades, ordenando e interpretando laboratorios y recetando medicamentos. En Us To You Mobile Health, Marcus De La Fuente (FNP-BC) brinda esta atención en colaboración con un médico Director Médico, según lo requerido para las prácticas de enfermeros practicantes en Texas.",
      },
      {
        q: "¿Tratan condiciones crónicas como diabetes o presión alta?",
        a: "Sí. Manejamos condiciones crónicas comunes como hipertensión, diabetes tipo 2, colesterol alto y trastornos de la tiroides. La atención incluye monitoreo, ajustes de medicamentos, análisis de laboratorio y orientación de estilo de vida con el tiempo — con la continuidad de ver al mismo proveedor en cada visita a domicilio en San Antonio.",
      },
      {
        q: "¿La atención a domicilio reemplaza la atención de emergencia?",
        a: "No. La atención primaria a domicilio es para necesidades rutinarias, preventivas y no urgentes. Ante dolor de pecho, dificultad para respirar, síntomas de derrame, lesiones graves o cualquier situación que ponga en riesgo la vida, llama al 911 o acude a la sala de emergencias más cercana. Podemos ayudar a coordinar el seguimiento.",
      },
    ],
  },

  "weight-loss": {
    metaTitle:
      "Pérdida de peso médica en San Antonio | GLP-1 y GLP-1/GIP a domicilio",
    metaDescription:
      "Pérdida de peso médica con supervisión médica en San Antonio, a domicilio. Opciones GLP-1 y GLP-1/GIP evaluadas, recetadas y monitoreadas por un enfermero practicante certificado. Revisado por el proveedor; los resultados varían.",
    h1: "Pérdida de peso médica en San Antonio",
    definition:
      "La pérdida de peso médica es un programa con supervisión médica que usa medicamentos recetados — como las terapias GLP-1 y GLP-1/GIP — junto con asesoría de estilo de vida para apoyar una reducción de peso saludable y sostenida. En San Antonio, Us To You Mobile Health brinda esta atención en casa, con evaluación, recetas y seguimiento de un enfermero practicante certificado.",
    whatItIs:
      "La pérdida de peso médica combina medicamentos basados en evidencia con asesoría práctica sobre nutrición, movimiento y hábitos. Tras una evaluación clínica, tu enfermero practicante determina si un medicamento GLP-1 (como semaglutida) o GLP-1/GIP dual (como tirzepatida) es apropiado, y luego monitorea tu progreso, dosis y tolerancia con seguimientos regulares en casa o virtuales.",
    whoFor: [
      "Adultos con un objetivo de salud relacionado con el peso que quieren guía clínica, no modas",
      "Personas que han luchado por bajar de peso solo con dieta y ejercicio",
      "Quienes prefieren atención privada en casa en lugar de una clínica",
      "Pacientes dispuestos a combinar el medicamento con cambios de estilo de vida sostenibles",
    ],
    table: {
      caption: "Semaglutida vs. tirzepatida de un vistazo",
      columnHeaders: ["", "Semaglutida (GLP-1)", "Tirzepatida (GLP-1/GIP)"],
      rows: [
        {
          label: "Clase de medicamento",
          cells: [
            "Agonista del receptor GLP-1",
            "Agonista dual de los receptores GLP-1 y GIP",
          ],
        },
        {
          label: "Cómo funciona",
          cells: [
            "Imita la hormona GLP-1 para reducir el apetito y retrasar el vaciado gástrico",
            "Actúa sobre dos hormonas intestinales (GLP-1 y GIP) para reducir el apetito y apoyar el metabolismo",
          ],
        },
        {
          label: "Frecuencia típica",
          cells: ["Inyección semanal", "Inyección semanal"],
        },
        {
          label: "Efectos secundarios comunes",
          cells: [
            "Náuseas, estreñimiento o diarrea — usualmente al inicio y según la dosis",
            "Náuseas, estreñimiento o diarrea — usualmente al inicio y según la dosis",
          ],
        },
        {
          label: "Cuál es adecuado para ti",
          cells: [
            "Se determina por evaluación clínica y criterio del proveedor",
            "Se determina por evaluación clínica y criterio del proveedor",
          ],
        },
      ],
      footnote:
        "Solo con fines educativos generales — no es consejo médico. Tu proveedor determina si algún medicamento es apropiado para ti.",
    },
    disclaimer:
      "Los medicamentos compuestos GLP-1 y GLP-1/GIP no están aprobados por la FDA, y los medicamentos compuestos no son revisados por la FDA en cuanto a seguridad, eficacia o calidad. Estos medicamentos se recetan solo después de una evaluación clínica, no son apropiados para todos y los resultados individuales varían. Todo tratamiento es revisado por el proveedor. {{TODO: confirmar qué medicamentos y farmacias usa la práctica}}",
    faq: [
      {
        q: "¿Qué es la pérdida de peso médica?",
        a: "La pérdida de peso médica es un programa supervisado clínicamente que combina medicamento recetado, cuando es apropiado, con asesoría de nutrición y estilo de vida. Un enfermero practicante certificado evalúa tu salud, determina si el tratamiento es adecuado y monitorea tu progreso. En Us To You Mobile Health, todo el programa se brinda en casa en San Antonio.",
      },
      {
        q: "¿Cuál es la diferencia entre semaglutida y tirzepatida?",
        a: "La semaglutida es un agonista del receptor GLP-1, mientras que la tirzepatida actúa sobre dos hormonas — GLP-1 y GIP. Ambas son inyecciones semanales que reducen el apetito. La acción dual de la tirzepatida puede ofrecer efectos metabólicos adicionales para algunos pacientes. Tu proveedor determina cuál, si alguna, es apropiada tras una evaluación clínica.",
      },
      {
        q: "¿Son seguros estos medicamentos para bajar de peso?",
        a: "Estos medicamentos se recetan solo después de una evaluación clínica y no son apropiados para todos; las versiones compuestas no están aprobadas por la FDA. Los efectos secundarios comunes incluyen náuseas y cambios digestivos, usualmente leves y según la dosis. Tu enfermero practicante revisa tu historial, te monitorea de cerca y ajusta el plan priorizando la seguridad.",
      },
      {
        q: "¿Califico para un programa GLP-1?",
        a: "La elegibilidad depende de tu historial médico, tu salud actual y tus objetivos — no todos califican. Durante tu evaluación, tu enfermero practicante revisa tus condiciones, medicamentos y laboratorios para decidir si el tratamiento es apropiado. Si no lo es, conversaremos sobre alternativas seguras y efectivas para ayudarte a alcanzar tus metas.",
      },
      {
        q: "¿Cómo se brinda el programa en casa?",
        a: "Tras una evaluación en casa o virtual, tu proveedor crea un plan y gestiona cualquier medicamento recetado. Las visitas de seguimiento para revisar progreso, dosis y tolerancia ocurren en tu hogar en San Antonio o por telesalud — lo que sea más conveniente — para que nunca tengas que estar en una sala de espera.",
      },
    ],
  },

  "iv-therapy": {
    metaTitle: "Terapia intravenosa móvil en San Antonio | Sueros a domicilio",
    metaDescription:
      "Terapia intravenosa móvil en San Antonio, a domicilio. Sueros de hidratación, recuperación y bienestar colocados y monitoreados por un enfermero practicante certificado. Beneficios descritos con cautela; no trata condiciones médicas.",
    h1: "Terapia intravenosa móvil en San Antonio",
    definition:
      "La terapia intravenosa móvil administra líquidos, vitaminas y nutrientes directamente al torrente sanguíneo a través de una vía IV, en tu hogar. En San Antonio, Us To You Mobile Health ofrece sueros a domicilio para hidratación, recuperación, energía y apoyo inmunológico — colocados y monitoreados por un enfermero practicante certificado, sin necesidad de ir a una clínica.",
    whatItIs:
      "La terapia IV infunde una mezcla personalizada de solución salina, electrolitos, vitaminas y minerales para una absorción más rápida que los suplementos orales. Tras una breve revisión de salud, tu enfermero practicante selecciona un suero apropiado, coloca la vía IV y te monitorea durante todo el proceso. Las sesiones suelen durar entre 30 y 60 minutos en la comodidad de tu hogar.",
    whoFor: [
      "Personas que se recuperan de deshidratación, viajes o actividad intensa",
      "Cualquiera que busque hidratación o apoyo vitamínico conveniente en casa",
      "Quienes prefieren atención en casa en lugar de un bar de sueros o clínica",
      "Pacientes autorizados por su proveedor para hidratación IV",
    ],
    list: {
      heading: "Sueros comunes",
      items: [
        "Hidratación — solución salina y electrolitos para rehidratar y refrescar",
        "Recuperación — líquidos con complejo B y minerales tras esfuerzo o viaje",
        "Apoyo inmunológico — vitamina C, zinc y vitaminas B",
        "Energía — mezclas de complejo B y B12",
        "{{TODO: confirmar el menú e ingredientes exactos de IV de la práctica}}",
      ],
    },
    disclaimer:
      "La terapia IV apoya la hidratación y el bienestar; no es un tratamiento para condiciones médicas ni sustituye la atención primaria. Los beneficios descritos son generales y no están garantizados — las experiencias individuales varían. La terapia IV se brinda solo después de una revisión de salud y no es apropiada para todos.",
    faq: [
      {
        q: "¿Qué es la terapia intravenosa móvil?",
        a: "La terapia intravenosa móvil es la hidratación e infusión de nutrientes por vía intravenosa brindada en tu ubicación en lugar de una clínica. Un enfermero practicante certificado revisa tu salud, coloca la vía IV y monitorea la sesión. En San Antonio, Us To You Mobile Health lleva sueros de hidratación, recuperación y bienestar directo a tu hogar.",
      },
      {
        q: "¿Qué contiene un suero IV?",
        a: "Un suero típico contiene solución salina estéril y electrolitos, a menudo combinados con vitaminas B, vitamina C o minerales según tus objetivos. Tu enfermero practicante selecciona la mezcla tras una breve revisión de salud y te explica exactamente qué incluye antes de comenzar la sesión, para que no haya sorpresas.",
      },
      {
        q: "¿Cuánto dura una sesión y duele?",
        a: "La mayoría de las sesiones de IV a domicilio duran entre 30 y 60 minutos, incluyendo la preparación y el monitoreo. Sentirás un breve pinchazo al colocar la vía, similar a una extracción de sangre rutinaria, después de lo cual es generalmente cómodo. Puedes relajarte, leer o descansar en casa mientras corre la infusión.",
      },
      {
        q: "¿La terapia IV es segura para todos?",
        a: "No. La terapia IV no es apropiada para todos — ciertas condiciones cardíacas, renales u otras pueden hacerla insegura. Por eso un enfermero practicante certificado revisa tu historial de salud primero. La terapia IV apoya la hidratación y el bienestar; no trata ni cura condiciones médicas y no sustituye la atención primaria.",
      },
    ],
  },

  b12: {
    metaTitle: "Inyecciones de B12 en San Antonio | Vitamina B12 a domicilio",
    metaDescription:
      "Inyecciones de vitamina B12 a domicilio en San Antonio por un enfermero practicante certificado. Visita individual rápida o complemento de otra atención. Beneficios descritos con cautela; más útiles cuando la B12 está baja.",
    h1: "Inyecciones de B12 en San Antonio",
    definition:
      "Una inyección de B12 es una dosis de vitamina B12 (cobalamina) administrada para apoyar la energía, el metabolismo y la salud del sistema nervioso, especialmente cuando los niveles están bajos. En San Antonio, Us To You Mobile Health aplica inyecciones de B12 en casa — administradas por un enfermero practicante certificado como visita individual rápida o complemento de otra atención.",
    whatItIs:
      "La vitamina B12 es esencial para la formación de glóbulos rojos, la función nerviosa y el metabolismo energético. Algunas personas — incluidos adultos mayores, quienes siguen dietas basadas en plantas o con problemas de absorción — pueden tener niveles bajos. Una inyección de B12 entrega la vitamina directamente, evitando el tracto digestivo. Tu enfermero practicante puede aconsejar si conviene hacer pruebas o tratamiento.",
    whoFor: [
      "Personas con niveles de B12 bajos diagnosticados o sospechados",
      "Adultos mayores y quienes siguen dietas basadas en plantas",
      "Cualquiera a quien un proveedor le haya aconsejado suplementar B12",
      "Pacientes que desean una inyección rápida y conveniente en casa",
    ],
    list: {
      heading: "Inyecciones comunes",
      items: [
        "Vitamina B12 (cobalamina)",
        "Mezclas de complejo B",
        "{{TODO: confirmar el menú completo de inyecciones de la práctica (p. ej., lipotrópicas / MIC)}}",
      ],
    },
    disclaimer:
      "Las inyecciones de B12 apoyan el bienestar general y son más beneficiosas para personas con niveles bajos de B12. Los beneficios no están garantizados y los resultados individuales varían. Las inyecciones se brindan tras una revisión de salud y no sustituyen el diagnóstico ni el tratamiento de una condición subyacente.",
    faq: [
      {
        q: "¿Para qué sirven las inyecciones de B12?",
        a: "Las inyecciones de B12 aportan vitamina B12 directamente para apoyar el metabolismo energético, la producción de glóbulos rojos y la salud nerviosa. Son más útiles para personas con niveles bajos de B12 por edad, dieta o problemas de absorción. En San Antonio, Us To You Mobile Health las administra en casa tras una breve revisión de salud.",
      },
      {
        q: "¿Con qué frecuencia debo aplicarme una inyección de B12?",
        a: "La frecuencia depende de tus niveles de B12 y la razón para suplementar — algunas personas se benefician de inyecciones semanales al inicio, otras mensuales o según se necesite. Tu enfermero practicante recomienda un esquema según tu historial y, cuando corresponde, resultados de laboratorio. No hay una respuesta única, por eso el plan es individualizado.",
      },
      {
        q: "¿Una inyección de B12 me dará más energía?",
        a: "Si tu fatiga se relaciona con B12 baja, corregir la deficiencia puede ayudar con la energía y el bienestar. Si tus niveles ya son normales, la B12 adicional difícilmente aumentará la energía. Los beneficios varían por persona y no están garantizados. Tu proveedor puede ayudar a determinar si la B12 baja contribuye a cómo te sientes.",
      },
      {
        q: "¿Son seguras las inyecciones de B12?",
        a: "La vitamina B12 es soluble en agua y generalmente bien tolerada, y el cuerpo elimina el exceso. Los efectos secundarios son poco comunes y usualmente leves, como dolor en el sitio de la inyección. Un enfermero practicante certificado revisa tu historial primero para confirmar que las inyecciones son apropiadas antes de administrarlas en casa.",
      },
    ],
  },

  peptides: {
    metaTitle: "Terapia con péptidos en San Antonio | Evaluada y a domicilio",
    metaDescription:
      "Terapia con péptidos conservadora y evaluada por el proveedor en San Antonio, a domicilio, por un enfermero practicante certificado. Muchos péptidos no están aprobados por la FDA; el tratamiento sigue a una evaluación y los resultados varían.",
    h1: "Terapia con péptidos en San Antonio",
    definition:
      "La terapia con péptidos usa cadenas cortas de aminoácidos, recetadas por un clínico, para apoyar objetivos de bienestar específicos como la recuperación y la vitalidad general. En San Antonio, Us To You Mobile Health ofrece protocolos de péptidos evaluados por el proveedor y brindados en casa, con receta y monitoreo de un enfermero practicante certificado tras una evaluación clínica.",
    whatItIs:
      "Los péptidos son moléculas naturales que actúan como señales en el cuerpo. En un entorno clínico, ciertos péptidos pueden usarse para apoyar objetivos como la recuperación de tejidos y el bienestar general. Como es un área en evolución, adoptamos un enfoque conservador e informado por la evidencia: el tratamiento sigue a una evaluación completa y se monitorea con el tiempo.",
    whoFor: [
      "Adultos que exploran apoyo de bienestar y recuperación bajo supervisión clínica",
      "Personas que quieren un enfoque evaluado y monitoreado por el proveedor",
      "Quienes prefieren atención privada en casa",
      "Pacientes cómodos con protocolos conservadores e informados por la evidencia",
    ],
    disclaimer:
      "Muchos productos de péptidos no están aprobados por la FDA, y la evidencia para algunos usos es limitada o aún emergente. La terapia con péptidos se receta solo después de una evaluación clínica, no es apropiada para todos y los resultados individuales varían. No afirmamos tratar, curar ni prevenir ninguna enfermedad. Todos los protocolos son revisados por el proveedor. {{TODO: confirmar qué péptidos ofrece la práctica}}",
    faq: [
      {
        q: "¿Qué es la terapia con péptidos?",
        a: "La terapia con péptidos usa cadenas específicas de aminoácidos, recetadas por un clínico, para apoyar objetivos de bienestar como la recuperación. Tras una evaluación clínica, un enfermero practicante certificado determina si un protocolo es apropiado y monitorea tu respuesta. En Us To You Mobile Health, la terapia con péptidos se brinda de forma conservadora y en casa en San Antonio.",
      },
      {
        q: "¿Los péptidos están aprobados por la FDA?",
        a: "Muchos productos de péptidos no están aprobados por la FDA, y la evidencia detrás de algunos usos aún es emergente. Adoptamos un enfoque conservador, recomendamos tratamiento solo tras una evaluación y somos transparentes sobre lo que está y no está bien establecido. Tu enfermero practicante explica la evidencia actual y sus limitaciones antes de comenzar un protocolo.",
      },
      {
        q: "¿Quién es candidato para la terapia con péptidos?",
        a: "La candidatura depende de tu historial de salud, tus objetivos y tus medicamentos actuales, y no todos califican. La terapia con péptidos no es apropiada durante el embarazo ni con ciertas condiciones. Durante tu evaluación, tu proveedor revisa tu situación y recomienda un protocolo solo si es adecuado para ti — de lo contrario, se conversan alternativas más seguras.",
      },
      {
        q: "¿Qué resultados puedo esperar?",
        a: "Los resultados varían de persona a persona, y no se garantiza ningún resultado específico. Como la evidencia para algunos péptidos es limitada, establecemos expectativas realistas y monitoreamos tu respuesta con el tiempo. Tu enfermero practicante se enfoca en la seguridad, ajusta el plan según se necesite y es honesto sobre lo que la evidencia actual sí y no respalda.",
      },
    ],
  },

  sclerotherapy: {
    metaTitle: "Escleroterapia en San Antonio | Tratamiento de arañas vasculares",
    metaDescription:
      "Escleroterapia a domicilio para arañas vasculares y várices pequeñas en San Antonio, realizada por un enfermero practicante certificado. Mínimamente invasiva, poco tiempo de recuperación; los resultados varían y pueden requerirse varias sesiones.",
    h1: "Escleroterapia en San Antonio",
    definition:
      "La escleroterapia es un tratamiento mínimamente invasivo para arañas vasculares y várices pequeñas, en el que se inyecta una solución en la vena para que se desvanezca con el tiempo. En San Antonio, Us To You Mobile Health ofrece escleroterapia a domicilio realizada por un enfermero practicante certificado, sin visita a la clínica y con poco tiempo de recuperación.",
    whatItIs:
      "Durante la escleroterapia, una aguja fina inyecta una solución esclerosante en la vena objetivo, que gradualmente colapsa y es reabsorbida por el cuerpo, desapareciendo de la vista. Se usa comúnmente para arañas vasculares cosméticas en las piernas. El tratamiento es rápido, y la mayoría de las personas retoman sus actividades el mismo día, a menudo usando compresión después.",
    whoFor: [
      "Adultos molestos por arañas vasculares o várices pequeñas superficiales",
      "Personas que quieren un tratamiento cosmético rápido y mínimamente invasivo",
      "Quienes prefieren la privacidad de una visita a domicilio",
      "Pacientes autorizados por un proveedor — no para embarazo ni ciertas condiciones",
    ],
    disclaimer:
      "La escleroterapia se usa generalmente para arañas vasculares cosméticas y várices pequeñas; no es un tratamiento para enfermedad venosa subyacente, que puede requerir evaluación por un especialista en venas. A veces se necesitan varias sesiones, los resultados varían y no todos son candidatos. Una evaluación del proveedor determina la idoneidad.",
    faq: [
      {
        q: "¿Qué es la escleroterapia?",
        a: "La escleroterapia es un procedimiento mínimamente invasivo que trata arañas vasculares y várices pequeñas. Una solución inyectada en la vena hace que colapse y se desvanezca gradualmente a medida que el cuerpo la reabsorbe. En Us To You Mobile Health, un enfermero practicante certificado realiza la escleroterapia en tu hogar en San Antonio.",
      },
      {
        q: "¿Duele la escleroterapia?",
        a: "La mayoría de las personas sienten solo molestias menores — un pequeño pinchazo y un ardor leve ocasional al inyectar la solución con una aguja fina. El tratamiento es breve y generalmente no se necesita anestesia. Cualquier dolor o moretón posterior suele ser leve y desaparece en días o un par de semanas.",
      },
      {
        q: "¿Cuántas sesiones necesitaré?",
        a: "Varía. Algunas arañas vasculares se desvanecen tras una sola sesión, mientras que otras necesitan dos o más tratamientos espaciados algunas semanas para el mejor resultado. Durante tu evaluación, tu proveedor estima cuántas sesiones pueden requerir tus venas específicas y establece expectativas realistas sobre el desvanecimiento con el tiempo.",
      },
      {
        q: "¿Cómo es la recuperación?",
        a: "La recuperación suele ser fácil — la mayoría de las personas vuelven a sus actividades normales el mismo día. Tu proveedor puede recomendar usar medias de compresión y caminar con regularidad, evitando el ejercicio intenso y la exposición al sol en el área por un periodo corto. Las venas tratadas se desvanecen gradualmente en varias semanas al reabsorberse.",
      },
      {
        q: "¿La escleroterapia es segura para todos?",
        a: "No. La escleroterapia no se recomienda durante el embarazo ni para personas con ciertas condiciones o antecedentes de coágulos. Trata venas superficiales de forma cosmética y no aborda la enfermedad venosa subyacente. Un enfermero practicante certificado revisa tu historial primero para confirmar que el tratamiento es apropiado antes de realizarlo en casa.",
      },
    ],
  },

  pediatrics: {
    metaTitle: "Visitas pediátricas a domicilio en San Antonio | Atención infantil",
    metaDescription:
      "Visitas pediátricas a domicilio en San Antonio — chequeos infantiles y consultas por enfermedad en casa por un enfermero practicante familiar certificado, con supervisión de un médico Director Médico. Una experiencia más tranquila, sin sala de espera.",
    h1: "Visitas pediátricas a domicilio en San Antonio",
    definition:
      "Las visitas pediátricas a domicilio llevan la atención médica de los niños — chequeos y consultas por enfermedad — a tu hogar en lugar de la sala de espera de una clínica. En San Antonio, Us To You Mobile Health ofrece atención pediátrica suave y conveniente en casa, por un enfermero practicante familiar certificado, con supervisión de un médico Director Médico, para una experiencia más tranquila para niños y padres.",
    whatItIs:
      "Las visitas pediátricas a domicilio cubren chequeos infantiles de rutina, controles de crecimiento y desarrollo, enfermedades comunes y orientación para padres — todo en la comodidad familiar del hogar. Para los niños, eso significa nada de salas de espera y menos ansiedad; para los padres, tiempo sin prisas con un proveedor que puede enfocarse en tu hijo y en tus preguntas.",
    whoFor: [
      "Familias que quieren que los niños sean atendidos en casa, sin sala de espera",
      "Padres de niños que encuentran las clínicas estresantes",
      "Hogares que equilibran trabajo, hermanos y horarios ajustados",
      "Cualquiera que busque continuidad con un proveedor de confianza",
    ],
    disclaimer:
      "La atención pediátrica a domicilio cubre necesidades rutinarias y no urgentes; no reemplaza la atención de emergencia ni, cuando se necesita, a un especialista pediátrico. Ante fiebre alta en un bebé pequeño, dificultad para respirar, síntomas graves o cualquier emergencia, llama al 911 o acude a la sala de emergencias más cercana. {{TODO: confirmar el rango de edad pediátrica atendido y la disponibilidad de vacunas}}",
    faq: [
      {
        q: "¿Qué incluyen las visitas pediátricas a domicilio?",
        a: "Las visitas pediátricas a domicilio incluyen chequeos infantiles, monitoreo de crecimiento y desarrollo, consultas por enfermedades comunes y orientación para padres — brindadas en casa. Nuestro enfermero practicante familiar certificado brinda esta atención con supervisión de un médico Director Médico. En San Antonio, significa visitas atentas y sin prisas, sin la sala de espera.",
      },
      {
        q: "¿Qué edades atienden?",
        a: "Como práctica familiar, atendemos a niños de distintas edades junto con adultos, apoyando la continuidad para todo el hogar. Las edades específicas y qué visitas son apropiadas en casa se confirman al agendar, así que comunícate con la edad de tu hijo y te diremos qué podemos brindar en tu hogar.",
      },
      {
        q: "¿Mi hijo puede hacerse un examen escolar o deportivo en casa?",
        a: "Sí. Las visitas a domicilio son una forma conveniente de completar exámenes infantiles de rutina y físicos escolares o deportivos. Tu proveedor realiza el examen, revisa el crecimiento y el historial, y completa los formularios requeridos. Agendar en casa significa nada de sala de espera y un entorno relajado para examinar a tu hijo.",
      },
      {
        q: "¿Cuándo elegir la sala de emergencias en lugar de una visita a domicilio?",
        a: "Elige la atención de emergencia ante cualquier síntoma grave o que ponga en riesgo la vida — dificultad para respirar, fiebre alta en un bebé muy pequeño, deshidratación severa, una lesión grave o un niño difícil de despertar. En esos casos, llama al 911 o acude a la sala de emergencias más cercana. Las visitas a domicilio son para necesidades rutinarias y no urgentes.",
      },
    ],
  },
};

export const servicePages: Record<Lang, Record<string, ServicePage>> = {
  en,
  es,
};
