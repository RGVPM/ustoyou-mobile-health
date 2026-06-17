/**
 * Bilingual copy for the /guides hub and each /guides/[slug] article.
 *
 * These are AEO/GEO educational articles: answer-first, conservative, GENERAL
 * education only — no dosing, no individualized advice, no efficacy guarantees.
 * Marcus De La Fuente is always FNP-BC / board-certified nurse practitioner — never
 * "doctor", "physician", or "MD".
 *
 * {{TODO}} discipline:
 *  - {{TODO: cite source}} marks any claim that would need a real citation.
 *  - Reviewer name/specialty are {{TODO}} until confirmed.
 *  - {{TODO}} markers live in block bodies / table footnotes / the visible
 *    reviewer line — NEVER in the `answer` block or FAQ answers, since those
 *    feed JSON-LD and must stay clean (placeholders are pruned from schema).
 */

import type { Lang } from "./content";

type GuideFaq = { q: string; a: string };
type GuideStep = { title: string; body: string };
type GuideTable = {
  caption: string;
  columnHeaders: string[];
  rows: { label: string; cells: string[] }[];
  footnote?: string;
};

export type GuideBlock =
  | { kind: "answer"; heading: string; body: string }
  | { kind: "list"; heading: string; body: string; items: string[] }
  | { kind: "steps"; heading: string; body?: string; steps: GuideStep[] }
  | { kind: "table"; heading: string; body?: string; table: GuideTable };

export type Guide = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Short, self-contained answer — the extractable snippet (40–60 words). */
  answer: string;
  /** One-line teaser for the hub card. */
  summary: string;
  blocks: GuideBlock[];
  disclaimer: string;
  faq: GuideFaq[];
};

export type GuideMeta = {
  slug: string;
  /** Icon key — see components/icons.tsx SERVICE_ICONS. */
  icon: string;
  /** Service slugs this guide converts toward. */
  related: string[];
};

// Order = display order on the hub + sitemap. Flagship comparison first.
export const GUIDES: GuideMeta[] = [
  { slug: "semaglutide-vs-tirzepatide", icon: "leaf", related: ["weight-loss", "peptides"] },
  { slug: "how-glp1-weight-loss-works", icon: "leaf", related: ["weight-loss"] },
  { slug: "iv-therapy-explained", icon: "drop", related: ["iv-therapy", "b12"] },
  { slug: "b12-injections-explained", icon: "syringe", related: ["b12", "iv-therapy"] },
  { slug: "peptide-therapy-explained", icon: "molecule", related: ["peptides", "weight-loss"] },
  {
    slug: "house-call-doctor-vs-nurse-practitioner-san-antonio",
    icon: "house",
    related: ["primary-care", "pediatrics"],
  },
];

export const GUIDE_SLUGS = GUIDES.map((g) => g.slug);

export function getGuideMeta(slug: string): GuideMeta | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

// Build/review date for this pass (real, not fabricated).
export const GUIDE_PUBLISHED_ISO = "2026-06-17";
export const GUIDE_UPDATED_ISO = "2026-06-17";

export type GuideUI = {
  hubMetaTitle: string;
  hubMetaDescription: string;
  hubH1: string;
  hubLead: string;
  breadcrumbHome: string;
  breadcrumbGuides: string;
  theShortAnswer: string;
  medicallyReviewedBy: string;
  reviewerName: string;
  reviewerCredential: string;
  lastUpdated: string;
  lastUpdatedDisplay: string;
  educationalNotice: string;
  importantNote: string;
  faqHeading: string;
  relatedServicesHeading: string;
  allGuides: string;
  readGuide: string;
  viewService: string;
};

export const guideUI: Record<Lang, GuideUI> = {
  en: {
    hubMetaTitle: "Health Guides | In-Home Care Education (San Antonio)",
    hubMetaDescription:
      "Plain-language guides on GLP-1 weight loss, semaglutide vs. tirzepatide, IV therapy, B12 injections, peptide therapy, and house-call care — educational, conservative, and medically reviewed.",
    hubH1: "Guides to in-home medical care",
    hubLead:
      "Plain-language, medically reviewed answers to the questions patients ask most — about weight-loss medications, IV therapy, B12, peptides, and how in-home care works. Educational only, never a substitute for a visit with a licensed provider.",
    breadcrumbHome: "Home",
    breadcrumbGuides: "Guides",
    theShortAnswer: "The short answer",
    medicallyReviewedBy: "Medically reviewed by",
    reviewerName: "{{TODO: Medical Director name}}",
    reviewerCredential: "{{TODO: specialty / credentials}}",
    lastUpdated: "Last updated",
    lastUpdatedDisplay: "June 17, 2026",
    educationalNotice:
      "This guide is for general education and is not medical advice. It does not create a provider–patient relationship. Always consult a licensed provider about your situation.",
    importantNote: "Important",
    faqHeading: "Frequently asked questions",
    relatedServicesHeading: "Related services",
    allGuides: "All guides",
    readGuide: "Read guide",
    viewService: "View service",
  },
  es: {
    hubMetaTitle: "Guías de salud | Educación sobre atención a domicilio (San Antonio)",
    hubMetaDescription:
      "Guías en lenguaje claro sobre pérdida de peso con GLP-1, semaglutida vs. tirzepatida, terapia intravenosa, inyecciones de B12, terapia con péptidos y atención a domicilio — educativas, conservadoras y revisadas médicamente.",
    hubH1: "Guías sobre la atención médica a domicilio",
    hubLead:
      "Respuestas en lenguaje claro y revisadas médicamente a las preguntas más comunes — sobre medicamentos para bajar de peso, terapia intravenosa, B12, péptidos y cómo funciona la atención a domicilio. Solo educativas, nunca un sustituto de una visita con un proveedor con licencia.",
    breadcrumbHome: "Inicio",
    breadcrumbGuides: "Guías",
    theShortAnswer: "La respuesta corta",
    medicallyReviewedBy: "Revisado médicamente por",
    reviewerName: "{{TODO: nombre del Director Médico}}",
    reviewerCredential: "{{TODO: especialidad / credenciales}}",
    lastUpdated: "Última actualización",
    lastUpdatedDisplay: "17 de junio de 2026",
    educationalNotice:
      "Esta guía es solo para educación general y no es consejo médico. No crea una relación entre proveedor y paciente. Consulta siempre a un proveedor con licencia sobre tu situación.",
    importantNote: "Importante",
    faqHeading: "Preguntas frecuentes",
    relatedServicesHeading: "Servicios relacionados",
    allGuides: "Todas las guías",
    readGuide: "Leer guía",
    viewService: "Ver servicio",
  },
};

// ===========================================================================
// EN guides
// ===========================================================================
const en: Record<string, Guide> = {
  "semaglutide-vs-tirzepatide": {
    metaTitle: "Semaglutide vs. Tirzepatide: What's the Difference? (Guide)",
    metaDescription:
      "A balanced, plain-language comparison of semaglutide and tirzepatide — mechanism (GLP-1 vs. GLP-1/GIP), administration, and what to expect. Educational only; a licensed provider decides what's appropriate.",
    h1: "Semaglutide vs. tirzepatide: what's the difference?",
    summary:
      "How these two weight-management medications compare — mechanism, administration, and what to expect.",
    answer:
      "Semaglutide and tirzepatide are both prescription, once-weekly injectable medications used for weight management and type 2 diabetes. Semaglutide targets one hormone pathway (GLP-1), while tirzepatide targets two (GLP-1 and GIP). Both reduce appetite; a licensed provider determines which, if either, is appropriate after a clinical evaluation.",
    blocks: [
      {
        kind: "answer",
        heading: "What is semaglutide?",
        body: "Semaglutide is a GLP-1 receptor agonist — it mimics the glucagon-like peptide-1 hormone to curb appetite, slow stomach emptying, and help regulate blood sugar. Depending on the specific product, it is used for type 2 diabetes or chronic weight management, typically as a once-weekly injection, under medical supervision.",
      },
      {
        kind: "answer",
        heading: "What is tirzepatide?",
        body: "Tirzepatide is a dual GLP-1 and GIP receptor agonist, meaning it acts on two gut hormones rather than one. GIP (glucose-dependent insulinotropic polypeptide) works alongside GLP-1 to influence appetite and metabolism. Like semaglutide, it is a once-weekly injection used under medical supervision, depending on the product, for diabetes or weight management.",
      },
      {
        kind: "table",
        heading: "Semaglutide vs. tirzepatide at a glance",
        body: "Both are prescription medications that require clinical supervision. This table summarizes general differences — not a recommendation.",
        table: {
          caption: "Semaglutide vs. tirzepatide comparison",
          columnHeaders: ["", "Semaglutide", "Tirzepatide"],
          rows: [
            {
              label: "Drug class",
              cells: ["GLP-1 receptor agonist", "Dual GLP-1 and GIP receptor agonist"],
            },
            { label: "Hormone target", cells: ["GLP-1", "GLP-1 and GIP"] },
            {
              label: "Administration",
              cells: [
                "Once-weekly injection (an oral form exists for some uses)",
                "Once-weekly injection",
              ],
            },
            {
              label: "Common uses",
              cells: [
                "Type 2 diabetes; chronic weight management (product-dependent)",
                "Type 2 diabetes; chronic weight management (product-dependent)",
              ],
            },
            {
              label: "How it helps",
              cells: [
                "Reduces appetite, slows gastric emptying, steadies blood sugar",
                "Reduces appetite and supports metabolism via two hormone pathways",
              ],
            },
            {
              label: "Common side effects",
              cells: [
                "Nausea, constipation, diarrhea — usually early and dose-related",
                "Nausea, constipation, diarrhea — usually early and dose-related",
              ],
            },
            {
              label: "What to expect",
              cells: [
                "Doses are titrated up gradually and monitored by a provider",
                "Doses are titrated up gradually and monitored by a provider",
              ],
            },
          ],
          footnote:
            "FDA-approved brand names and indications differ by medication and can change over time. This is general education, not medical advice. {{TODO: cite current FDA-approved indications}}",
        },
      },
      {
        kind: "answer",
        heading: "Which is more effective for weight loss?",
        body: "There is no universal answer. Effectiveness depends on the individual, the specific product and dose, adherence, and the overall program. Head-to-head clinical comparisons exist, but results vary from person to person, and the better option is whichever a licensed provider determines is appropriate and safe for you. {{TODO: cite head-to-head trial data if a specific claim is made}}",
      },
      {
        kind: "list",
        heading: "How do you choose between them?",
        body: "The choice is a clinical decision made with a licensed provider, who weighs factors such as:",
        items: [
          "Your health history, conditions, and current medications",
          "Your goals and tolerance for potential side effects",
          "Whether a product is FDA-approved for your intended use",
          "Availability, cost, and insurance considerations",
          "The provider's overall clinical judgment",
        ],
      },
    ],
    disclaimer:
      "This article is general education, not medical advice, and does not replace a consultation with a licensed provider. Both medications are prescription-only and require clinical supervision. Compounded versions are not FDA-approved, and compounded drugs are not reviewed by the FDA for safety, effectiveness, or quality. Individual results vary; no outcome is guaranteed.",
    faq: [
      {
        q: "Is tirzepatide better than semaglutide?",
        a: "Not necessarily. Tirzepatide acts on two hormone pathways and semaglutide on one, but the better choice depends on your health, goals, tolerance, and what a licensed provider determines is appropriate. Both are effective options for many people. The right medication is an individualized decision made with clinical guidance, not by comparison alone.",
      },
      {
        q: "Are semaglutide and tirzepatide the same drug?",
        a: "No. They are different medications with different mechanisms. Semaglutide is a GLP-1 receptor agonist, while tirzepatide is a dual GLP-1/GIP receptor agonist that targets a second hormone. Both are once-weekly injections used under medical supervision, but they are distinct drugs with separate approvals and product names.",
      },
      {
        q: "Can you switch from one to the other?",
        a: "Switching is a clinical decision that only a licensed provider should make and supervise, based on your response, tolerance, and goals. Never start, stop, or switch prescription medications on your own. If you are considering a change, talk with your provider, who can adjust your plan safely and monitor the transition.",
      },
      {
        q: "Do both cause the same side effects?",
        a: "Both commonly cause gastrointestinal side effects — nausea, constipation, or diarrhea — that are usually mild and most noticeable early as doses increase. Less common but more serious effects are possible with either. Your provider reviews your risks, monitors you over time, and adjusts the plan to prioritize safety.",
      },
      {
        q: "Can I get a weight-management program in San Antonio?",
        a: "Yes. Us To You Mobile Health provides medically supervised weight management at home in San Antonio, with evaluation, prescribing when appropriate, and follow-up from a board-certified nurse practitioner under physician Medical Director oversight. A clinical evaluation determines whether semaglutide, tirzepatide, or another approach is right for you.",
      },
    ],
  },

  "how-glp1-weight-loss-works": {
    metaTitle: "How GLP-1 Medication Works for Weight Loss (Guide)",
    metaDescription:
      "How GLP-1 medications support weight loss — the mechanism, general candidacy, side effects, and what a medically supervised program looks like. Educational only; consult a licensed provider.",
    h1: "How does GLP-1 medication work for weight loss?",
    summary:
      "The mechanism behind GLP-1 weight-loss medications and what supervised treatment involves.",
    answer:
      "GLP-1 medications are prescription drugs that mimic a natural gut hormone (glucagon-like peptide-1) to reduce appetite, slow stomach emptying, and help regulate blood sugar. Used within a medically supervised program alongside nutrition and activity changes, they can support weight loss in eligible adults. A licensed provider decides whether treatment is appropriate.",
    blocks: [
      {
        kind: "answer",
        heading: "What is GLP-1?",
        body: "GLP-1 (glucagon-like peptide-1) is a hormone your gut releases after eating. It signals fullness to the brain, slows how quickly the stomach empties, and prompts the pancreas to release insulin. GLP-1 medications are lab-made versions that amplify these natural signals, which is why they can reduce appetite and food intake.",
      },
      {
        kind: "list",
        heading: "How does GLP-1 medication cause weight loss?",
        body: "GLP-1 medications support weight loss mainly by reducing appetite so you naturally eat less. Specifically, they:",
        items: [
          "Curb appetite by acting on hunger centers in the brain",
          "Slow gastric emptying, so you feel full longer",
          "Help regulate blood sugar, which may reduce cravings",
          "Support — but do not replace — nutrition and activity changes",
        ],
      },
      {
        kind: "answer",
        heading: "Who is a candidate for GLP-1 therapy?",
        body: "Candidacy is determined by a licensed provider based on your health history, current conditions, medications, and goals — not everyone qualifies. GLP-1 medications are generally considered for adults who meet specific clinical criteria, and they are not appropriate during pregnancy or with certain conditions. Only a clinical evaluation can determine whether treatment is suitable for you.",
      },
      {
        kind: "steps",
        heading: "What does a medically supervised GLP-1 program look like?",
        body: "A responsible program is built around clinical oversight, not just a prescription.",
        steps: [
          {
            title: "Evaluation",
            body: "A licensed provider reviews your history, medications, and goals, and orders labs when appropriate to determine whether treatment is suitable.",
          },
          {
            title: "Personalized plan",
            body: "If appropriate, your provider creates a plan that pairs medication with nutrition, activity, and behavior support, and explains the benefits, risks, and alternatives.",
          },
          {
            title: "Monitoring & follow-up",
            body: "Regular follow-ups track your progress, tolerance, and any side effects, so the plan can be adjusted over time to prioritize safety.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "What are common side effects of GLP-1 medications?",
        body: "The most commonly reported side effects are gastrointestinal — nausea, constipation, diarrhea, or stomach discomfort — and are usually mild and most noticeable early in treatment as doses increase. More serious side effects are less common. Because individual responses vary, any side effects should be discussed with your provider, who can adjust the plan.",
      },
    ],
    disclaimer:
      "This article is general education, not medical advice, and does not replace a consultation with a licensed provider. GLP-1 medications require a prescription and clinical supervision. Compounded GLP-1 medications are not FDA-approved, and compounded drugs are not reviewed by the FDA for safety, effectiveness, or quality. Individual results vary; no outcome is guaranteed.",
    faq: [
      {
        q: "Do GLP-1 medications work without diet and exercise?",
        a: "GLP-1 medications work best as part of a complete program that includes nutrition, physical activity, and behavior changes. The medication reduces appetite, but lasting results depend on sustainable habits. Most medically supervised programs pair the medication with coaching, and a licensed provider monitors progress and adjusts the plan over time.",
      },
      {
        q: "How fast does GLP-1 weight loss happen?",
        a: "The pace varies widely from person to person and depends on the medication, the dose schedule set by your provider, and your overall plan. Providers typically increase doses gradually to improve tolerance, so changes tend to be steady rather than sudden. Because results are not guaranteed, your provider tracks progress and adjusts care.",
      },
      {
        q: "Is weight regained after stopping?",
        a: "Some people regain weight after stopping GLP-1 medication, especially without lasting lifestyle changes, because appetite signals return. That is why supervised programs emphasize nutrition, activity, and behavior alongside medication. Your provider can discuss long-term strategies and what to expect if and when treatment ends. Individual experiences vary.",
      },
      {
        q: "Are GLP-1 medications safe?",
        a: "GLP-1 medications are prescription drugs that should be used only under clinical supervision. Common side effects are gastrointestinal and usually mild, while serious effects are less common. They are not appropriate for everyone, including during pregnancy or with certain conditions. A licensed provider weighs the benefits and risks for your specific situation.",
      },
      {
        q: "Can I get GLP-1 treatment at home in San Antonio?",
        a: "Yes. Us To You Mobile Health offers medically supervised weight management in your San Antonio home, including evaluation, prescribing when appropriate, and follow-up by a board-certified nurse practitioner with physician Medical Director oversight. A clinical evaluation determines whether GLP-1 therapy is suitable for you.",
      },
    ],
  },

  "iv-therapy-explained": {
    metaTitle: "IV Therapy Explained: What It Is & How It Works (Guide)",
    metaDescription:
      "What IV therapy is, common drip types, what to expect at an in-home visit, and its benefits and limits. Conservative, educational, and clear that IV therapy is a wellness service — not a cure.",
    h1: "What is IV therapy, and how does it work?",
    summary:
      "What IV therapy is, common drip types, and what to expect at an in-home visit.",
    answer:
      "IV (intravenous) therapy delivers fluids, electrolytes, vitamins, or minerals directly into a vein, allowing rapid absorption compared with oral intake. It is commonly used for hydration and wellness support. IV therapy is administered by a trained clinician after a health review and is not a treatment or cure for medical conditions.",
    blocks: [
      {
        kind: "answer",
        heading: "What is IV therapy?",
        body: "IV therapy is the delivery of a sterile solution — usually saline with electrolytes, and sometimes added vitamins or minerals — directly into the bloodstream through a small catheter placed in a vein. Because it bypasses the digestive system, the contents are absorbed quickly and completely. A trained clinician selects, places, and monitors the infusion.",
      },
      {
        kind: "list",
        heading: "What are common types of IV drips?",
        body: "In-home drips are usually organized around general goals such as:",
        items: [
          "Hydration — saline and electrolytes to replace fluids",
          "Recovery — fluids with B vitamins and minerals after exertion or travel",
          "Immune support — vitamin C, zinc, and B vitamins",
          "Energy — B-complex and B12 blends",
          "{{TODO: confirm the exact in-home IV menu offered}}",
        ],
      },
      {
        kind: "steps",
        heading: "What happens during an in-home IV therapy visit?",
        steps: [
          {
            title: "Health review",
            body: "A clinician reviews your health history and goals to confirm IV therapy is appropriate and to choose a suitable drip.",
          },
          {
            title: "Placement",
            body: "After cleaning the site, the clinician places a small IV catheter — usually in the arm — similar to a routine blood draw.",
          },
          {
            title: "Infusion & monitoring",
            body: "The fluids run over roughly 30–60 minutes while the clinician monitors you. You can relax at home, and the catheter is removed when finished.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "What are the benefits and limits of IV therapy?",
        body: "IV therapy can rehydrate quickly and deliver fluids and nutrients efficiently, which some people find helpful after dehydration, travel, or strenuous activity. Benefits described by providers are general, not guaranteed, and vary by person. Importantly, IV therapy is a wellness service — it does not treat, cure, or prevent medical conditions and is not a substitute for primary care.",
      },
      {
        kind: "answer",
        heading: "Is IV therapy safe?",
        body: "IV therapy is generally considered safe when administered by a trained clinician after a health review, but it is not appropriate for everyone. Certain heart, kidney, or other conditions can make it unsafe, and any IV carries small risks like bruising or infection at the site. A clinical screening helps determine whether it is suitable for you.",
      },
    ],
    disclaimer:
      "This article is for general education and is not medical advice. IV therapy is a wellness service, not a treatment for medical conditions, and benefits are not guaranteed. It should be administered by a trained clinician after a health review. Consult a licensed provider about whether IV therapy is appropriate for you.",
    faq: [
      {
        q: "How long does IV therapy take?",
        a: "Most IV therapy sessions take about 30 to 60 minutes once the IV is placed, depending on the volume of fluid and the specific drip. At-home visits also include time for a health review and setup. You can sit comfortably and relax while the infusion runs, then resume your day afterward.",
      },
      {
        q: "Does an IV hurt?",
        a: "You will feel a brief pinch when the catheter is inserted, similar to a routine blood draw, and most people are comfortable for the rest of the session. Mild bruising or tenderness at the site can occur afterward. A trained clinician places and monitors the IV to keep you as comfortable as possible.",
      },
      {
        q: "How often can you get IV therapy?",
        a: "Frequency depends on your goals, your health, and a clinician's guidance — there is no single recommended schedule for wellness IVs. Because IV therapy is not a treatment for medical conditions, more is not necessarily better. A licensed provider can help you decide whether and how often it makes sense.",
      },
      {
        q: "Does IV therapy actually work?",
        a: "IV therapy reliably rehydrates and delivers fluids and nutrients directly into the bloodstream. Beyond hydration, many wellness benefits are described generally and are not guaranteed, and evidence varies. It is best viewed as convenient hydration and nutrient support — not a cure — and it does not replace a balanced diet or medical care.",
      },
      {
        q: "Can I get IV therapy at home in San Antonio?",
        a: "Yes. Us To You Mobile Health brings IV therapy to your home across San Antonio. A board-certified nurse practitioner reviews your health, places the IV, and monitors the session, so you get convenient hydration and wellness support without visiting a clinic or drip bar.",
      },
    ],
  },

  "b12-injections-explained": {
    metaTitle: "B12 Injections Explained: Uses, Benefits & Safety (Guide)",
    metaDescription:
      "What B12 injections are, who may benefit, what to expect, and safety. Conservative and educational — B12 injections help most when levels are low; benefits aren't guaranteed for everyone.",
    h1: "What are B12 injections, and what are they used for?",
    summary:
      "What vitamin B12 injections do, who benefits most, and what to expect at a visit.",
    answer:
      "A B12 injection delivers vitamin B12 (cobalamin) into the muscle or under the skin to support energy metabolism, red blood cell production, and nerve function. They are most beneficial for people with low B12 levels due to age, diet, or absorption issues. A provider confirms whether testing or injections make sense.",
    blocks: [
      {
        kind: "answer",
        heading: "What is vitamin B12, and why does it matter?",
        body: "Vitamin B12 (cobalamin) is an essential nutrient your body needs to make red blood cells, maintain healthy nerves, and convert food into energy. The body does not produce it, so it must come from food or supplements. Low levels can cause fatigue, weakness, or nerve symptoms, which is why some people benefit from supplementation.",
      },
      {
        kind: "answer",
        heading: "How do B12 injections work?",
        body: "B12 injections deliver the vitamin directly into the muscle or under the skin, bypassing the digestive tract. This is useful for people who cannot absorb B12 well from food or pills — for example, due to age, certain conditions, or some medications. For them, injections can raise B12 levels more reliably than oral supplements.",
      },
      {
        kind: "list",
        heading: "Who might benefit from B12 injections?",
        body: "B12 injections are most helpful for people with low or borderline levels, such as:",
        items: [
          "Older adults, who absorb B12 less efficiently",
          "People following vegan or vegetarian diets",
          "Those with absorption conditions or after certain surgeries",
          "Anyone diagnosed with B12 deficiency by a provider",
        ],
      },
      {
        kind: "steps",
        heading: "What happens at an in-home B12 visit?",
        steps: [
          {
            title: "Health review",
            body: "A clinician reviews your symptoms, diet, and history, and discusses whether testing your B12 level is appropriate.",
          },
          {
            title: "Injection",
            body: "If suitable, the clinician gives a quick injection, usually in the upper arm — it takes only a moment.",
          },
          {
            title: "Plan",
            body: "Your provider recommends whether to repeat injections and how often, based on your needs and any lab results.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "Are B12 injections safe, and do they boost energy?",
        body: "Vitamin B12 is water-soluble and generally well tolerated; the body clears excess amounts, so side effects are uncommon and usually mild, like soreness at the injection site. If fatigue is caused by low B12, correcting it may improve energy — but if your levels are already normal, extra B12 is unlikely to help. Benefits are not guaranteed.",
      },
    ],
    disclaimer:
      "This article is general education, not medical advice. B12 injections are most beneficial for people with low B12 levels, and benefits are not guaranteed for everyone. Injections should follow a health review. Consult a licensed provider about testing and whether B12 injections are appropriate for you.",
    faq: [
      {
        q: "Do B12 injections give you energy?",
        a: "If your fatigue is related to a B12 deficiency, correcting low levels can improve energy and well-being. If your B12 is already in the normal range, additional B12 is unlikely to boost energy, since the body simply clears the excess. A provider can check whether low B12 may be affecting you.",
      },
      {
        q: "How often do you need B12 injections?",
        a: "It depends on the reason for supplementing and your B12 levels. Some people need more frequent injections at first, then a maintenance schedule; others need them only occasionally. There is no universal schedule. A licensed provider recommends a plan based on your symptoms, history, and lab results when appropriate.",
      },
      {
        q: "Are B12 injections better than pills?",
        a: "For people who absorb B12 normally, oral supplements often work well. Injections are particularly useful when absorption is impaired — due to age, certain conditions, or some medications — because they bypass the digestive system. The best option depends on your situation, which a provider can help you determine after a review.",
      },
      {
        q: "Are there side effects?",
        a: "B12 is water-soluble and generally well tolerated, so side effects are uncommon and usually minor, such as temporary soreness, redness, or swelling at the injection site. Serious reactions are rare. Because individual situations differ, a clinician reviews your history first and can answer questions about your specific risks.",
      },
      {
        q: "Can I get B12 injections at home in San Antonio?",
        a: "Yes. Us To You Mobile Health offers in-home B12 injections across San Antonio, given by a board-certified nurse practitioner after a brief health review. It can be a quick standalone visit or added to other in-home care, so you skip the clinic waiting room entirely.",
      },
    ],
  },

  "peptide-therapy-explained": {
    metaTitle: "Peptide Therapy Explained: What It Is & What to Know (Guide)",
    metaDescription:
      "What peptide therapy is, how it is used in wellness medicine, and what to know before considering it. Conservative and honest — many peptides aren't FDA-approved and evidence varies.",
    h1: "What is peptide therapy?",
    summary:
      "What peptides are, how they're used, and the important caveats to understand first.",
    answer:
      "Peptide therapy is the clinical use of peptides — short chains of amino acids that act as signaling molecules in the body — to support specific wellness goals such as recovery. Because evidence for some uses is limited and many peptide products are not FDA-approved, treatment should follow a clinical evaluation and ongoing provider supervision.",
    blocks: [
      {
        kind: "answer",
        heading: "What are peptides?",
        body: "Peptides are short chains of amino acids — the building blocks of proteins — that act as messengers in the body, influencing processes like metabolism, repair, and signaling. The body makes many peptides naturally. In a clinical setting, specific peptides may be prescribed to support targeted wellness goals, always under professional supervision.",
      },
      {
        kind: "answer",
        heading: "How is peptide therapy used?",
        body: "In wellness medicine, select peptides are sometimes used to support goals such as tissue recovery and general well-being. Because this is an evolving area with varying levels of evidence, responsible use means a provider evaluates whether a peptide is appropriate, explains what is and is not well established, and monitors your response over time.",
      },
      {
        kind: "list",
        heading: "What should you know before considering peptide therapy?",
        body: "A few important points to understand:",
        items: [
          "Many peptide products are not FDA-approved, and evidence for some uses is limited or emerging",
          "Quality and sourcing vary, so clinical oversight matters",
          "Peptides require an evaluation — they are not appropriate for everyone",
          "Results vary and are not guaranteed",
          "Honest providers set realistic expectations",
        ],
      },
      {
        kind: "steps",
        heading: "What does a responsible peptide program look like?",
        steps: [
          {
            title: "Evaluation",
            body: "A licensed provider reviews your history, goals, and medications to determine whether a peptide protocol is reasonable and safe.",
          },
          {
            title: "Informed plan",
            body: "If appropriate, your provider explains the current evidence, potential risks, and alternatives, and you decide together.",
          },
          {
            title: "Monitoring",
            body: "Your provider monitors your response over time and adjusts or stops the plan as needed, prioritizing safety.",
          },
        ],
      },
    ],
    disclaimer:
      "This article is general education, not medical advice. Many peptide products are not FDA-approved, and evidence for some uses is limited or emerging. Peptide therapy requires a clinical evaluation and provider supervision, is not appropriate for everyone, and makes no claim to treat, cure, or prevent any disease. Individual results vary.",
    faq: [
      {
        q: "Are peptides FDA-approved?",
        a: "Some peptides are FDA-approved for specific medical uses, but many products marketed for wellness are not, and evidence for some uses is limited or still emerging. A responsible provider is transparent about what is and is not established and recommends treatment only after an evaluation. Always discuss any peptide with a licensed provider first.",
      },
      {
        q: "Are peptides safe?",
        a: "Safety depends on the specific peptide, its source and quality, the dose a provider determines, and your health. Because oversight and product quality vary, peptides should be used only under clinical supervision after an evaluation. They are not appropriate for everyone, including during pregnancy or with certain conditions.",
      },
      {
        q: "What can peptide therapy help with?",
        a: "In wellness medicine, certain peptides are used to support goals such as recovery and general well-being. However, evidence varies and no outcome is guaranteed. Reputable providers avoid overstating benefits, set realistic expectations, and recommend peptides only when a clinical evaluation suggests they may be reasonable and safe for you.",
      },
      {
        q: "Who should not use peptides?",
        a: "Peptide therapy is not appropriate during pregnancy or breastfeeding, or for people with certain medical conditions, and it may interact with other treatments. Candidacy is determined by a licensed provider after reviewing your history. If a protocol is not suitable, your provider should discuss safer, better-established alternatives with you.",
      },
      {
        q: "Can I get peptide therapy in San Antonio?",
        a: "Yes. Us To You Mobile Health offers conservative, provider-evaluated peptide therapy at home in San Antonio. A board-certified nurse practitioner, with physician Medical Director oversight, evaluates whether a protocol is appropriate, explains the evidence, and monitors your response — so care stays grounded and supervised.",
      },
    ],
  },

  "house-call-doctor-vs-nurse-practitioner-san-antonio": {
    metaTitle: "House Call 'Doctor' vs. Nurse Practitioner in San Antonio (Guide)",
    metaDescription:
      "What a 'house call doctor' really means, how nurse practitioners compare to physicians, and who performs your in-home visit in San Antonio — honestly explained. Educational only.",
    h1: "House call 'doctor' vs. nurse practitioner in San Antonio: what's the difference?",
    summary:
      "What 'house call doctor' really means and who actually performs your in-home visit.",
    answer:
      "'House call doctor' is a popular term for medical care delivered at home, but the visiting clinician is not always a physician. In San Antonio, Us To You Mobile Health provides in-home visits through a board-certified nurse practitioner (FNP-BC), supported by a collaborating physician Medical Director. Here is what that means for your care.",
    blocks: [
      {
        kind: "answer",
        heading: "What is a 'house call doctor'?",
        body: "'House call doctor' is an everyday phrase for a clinician who comes to your home instead of seeing you in a clinic. Historically it meant a physician, but today in-home medical visits are commonly provided by nurse practitioners and physician assistants as well. The term describes the convenience of the visit more than a specific credential.",
      },
      {
        kind: "answer",
        heading: "What is a nurse practitioner (FNP-BC)?",
        body: "A nurse practitioner (NP) is an advanced-practice registered nurse with graduate-level clinical training. A board-certified Family Nurse Practitioner (FNP-BC) is credentialed to care for patients across the lifespan — diagnosing illnesses, ordering and interpreting tests, creating treatment plans, and prescribing medications. NPs provide primary and wellness care in many settings, including the home.",
      },
      {
        kind: "table",
        heading: "Nurse practitioner vs. physician: how they compare",
        body: "Both are licensed clinicians. This table outlines general differences and how the roles work at our practice.",
        table: {
          caption: "Nurse practitioner vs. physician comparison",
          columnHeaders: ["", "Nurse Practitioner (FNP-BC)", "Physician (MD/DO)"],
          rows: [
            {
              label: "Training",
              cells: [
                "Graduate nursing degree plus national board certification",
                "Medical school plus residency",
              ],
            },
            {
              label: "Core scope",
              cells: [
                "Diagnoses, orders and interprets tests, prescribes, manages care",
                "Diagnoses, orders and interprets tests, prescribes, manages care; broader surgical and specialty scope",
              ],
            },
            {
              label: "In Texas",
              cells: [
                "Practices in collaboration with a physician (Medical Director)",
                "May collaborate with or oversee nurse practitioners",
              ],
            },
            {
              label: "At Us To You Mobile Health",
              cells: [
                "Performs your in-home visits",
                "Serves as Medical Director, providing oversight — does not perform the visits",
              ],
            },
          ],
          footnote:
            "Roles and scope-of-practice rules vary by state and change over time. {{TODO: cite current Texas Board of Nursing scope-of-practice rules}}",
        },
      },
      {
        kind: "answer",
        heading: "Who provides my in-home visit at Us To You Mobile Health?",
        body: "Your in-home visits are provided by Marcus De La Fuente, a board-certified Family Nurse Practitioner (FNP-BC). He works in collaboration with a licensed physician who serves as our Medical Director, providing clinical oversight as required for nurse-practitioner practices in Texas. The Medical Director supports care quality but does not personally perform routine visits.",
      },
      {
        kind: "list",
        heading: "Does it matter whether a doctor or an NP makes the house call?",
        body: "For most primary and wellness care, what matters most is safe, attentive, licensed care, and a growing body of research supports high-quality outcomes from nurse-practitioner-led primary care {{TODO: cite source}}. Key things to look for:",
        items: [
          "A licensed, board-certified clinician",
          "Physician collaboration or oversight where required",
          "Clear communication and time to answer your questions",
          "Appropriate referral when specialty care is needed",
        ],
      },
    ],
    disclaimer:
      "This article is general education, not medical advice. Clinician roles and scope-of-practice rules vary by state and change over time. At Us To You Mobile Health, in-home visits are performed by a board-certified nurse practitioner (FNP-BC) with physician Medical Director oversight; we do not represent that a physician performs the visits. Consult a licensed provider for care.",
    faq: [
      {
        q: "Is a house call made by a doctor or a nurse practitioner?",
        a: "It depends on the practice. At Us To You Mobile Health in San Antonio, your in-home visit is performed by a board-certified nurse practitioner (FNP-BC), not a physician. A collaborating physician serves as Medical Director, providing the oversight required in Texas. We are transparent that an NP — not an MD — delivers your care.",
      },
      {
        q: "Can a nurse practitioner diagnose and prescribe?",
        a: "Yes. A board-certified nurse practitioner can evaluate symptoms, diagnose conditions, order and interpret labs, develop treatment plans, and prescribe medications. In Texas, NPs do this in collaboration with a physician. This allows an FNP-BC to serve as your primary clinician for many everyday and wellness needs, including in-home visits.",
      },
      {
        q: "Is NP-led care as good as physician care?",
        a: "For many everyday and preventive needs, board-certified nurse practitioners provide safe, effective care and refer to physicians or specialists when appropriate. The most important factors are licensure, certification, oversight, and communication. Complex or highly specialized conditions may still call for a physician, and a good NP knows when to refer.",
      },
      {
        q: "Why does a nurse practitioner work with a Medical Director?",
        a: "In Texas, nurse practitioners practice in collaboration with a physician. The Medical Director provides clinical oversight, supports protocols, and is available for consultation, which strengthens safety and quality. This collaborative model lets an FNP-BC deliver convenient in-home care while ensuring physician involvement in the practice's clinical standards.",
      },
      {
        q: "Do you offer house calls in San Antonio?",
        a: "Yes. Us To You Mobile Health provides in-home medical visits across San Antonio, delivered by a board-certified nurse practitioner (FNP-BC) with physician Medical Director oversight. Services range from primary care to wellness treatments, all in the comfort of your home — the convenience of a house call, with transparent, licensed care.",
      },
    ],
  },
};

// ===========================================================================
// ES guides
// ===========================================================================
const es: Record<string, Guide> = {
  "semaglutide-vs-tirzepatide": {
    metaTitle: "Semaglutida vs. tirzepatida: ¿cuál es la diferencia? (Guía)",
    metaDescription:
      "Una comparación equilibrada y en lenguaje claro de la semaglutida y la tirzepatida — mecanismo (GLP-1 vs. GLP-1/GIP), administración y qué esperar. Solo educativa; un proveedor con licencia decide qué es apropiado.",
    h1: "Semaglutida vs. tirzepatida: ¿cuál es la diferencia?",
    summary:
      "Cómo se comparan estos dos medicamentos para el control de peso — mecanismo, administración y qué esperar.",
    answer:
      "La semaglutida y la tirzepatida son medicamentos inyectables recetados, de aplicación semanal, usados para el control de peso y la diabetes tipo 2. La semaglutida actúa sobre una vía hormonal (GLP-1), mientras que la tirzepatida actúa sobre dos (GLP-1 y GIP). Ambas reducen el apetito; un proveedor con licencia determina cuál, si alguna, es apropiada tras una evaluación clínica.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué es la semaglutida?",
        body: "La semaglutida es un agonista del receptor GLP-1 — imita la hormona péptido similar al glucagón tipo 1 para reducir el apetito, retrasar el vaciado del estómago y ayudar a regular el azúcar en sangre. Según el producto, se usa para la diabetes tipo 2 o el control de peso crónico, generalmente como inyección semanal, bajo supervisión médica.",
      },
      {
        kind: "answer",
        heading: "¿Qué es la tirzepatida?",
        body: "La tirzepatida es un agonista dual de los receptores GLP-1 y GIP, lo que significa que actúa sobre dos hormonas intestinales en lugar de una. El GIP (polipéptido insulinotrópico dependiente de glucosa) trabaja junto al GLP-1 para influir en el apetito y el metabolismo. Como la semaglutida, es una inyección semanal usada bajo supervisión médica.",
      },
      {
        kind: "table",
        heading: "Semaglutida vs. tirzepatida de un vistazo",
        body: "Ambos son medicamentos recetados que requieren supervisión clínica. Esta tabla resume diferencias generales — no es una recomendación.",
        table: {
          caption: "Comparación de semaglutida vs. tirzepatida",
          columnHeaders: ["", "Semaglutida", "Tirzepatida"],
          rows: [
            {
              label: "Clase de medicamento",
              cells: ["Agonista del receptor GLP-1", "Agonista dual de los receptores GLP-1 y GIP"],
            },
            { label: "Hormona objetivo", cells: ["GLP-1", "GLP-1 y GIP"] },
            {
              label: "Administración",
              cells: [
                "Inyección semanal (existe una forma oral para algunos usos)",
                "Inyección semanal",
              ],
            },
            {
              label: "Usos comunes",
              cells: [
                "Diabetes tipo 2; control de peso crónico (según el producto)",
                "Diabetes tipo 2; control de peso crónico (según el producto)",
              ],
            },
            {
              label: "Cómo ayuda",
              cells: [
                "Reduce el apetito, retrasa el vaciado gástrico, estabiliza el azúcar en sangre",
                "Reduce el apetito y apoya el metabolismo mediante dos vías hormonales",
              ],
            },
            {
              label: "Efectos secundarios comunes",
              cells: [
                "Náuseas, estreñimiento, diarrea — usualmente al inicio y según la dosis",
                "Náuseas, estreñimiento, diarrea — usualmente al inicio y según la dosis",
              ],
            },
            {
              label: "Qué esperar",
              cells: [
                "Las dosis se aumentan gradualmente y un proveedor las monitorea",
                "Las dosis se aumentan gradualmente y un proveedor las monitorea",
              ],
            },
          ],
          footnote:
            "Las marcas e indicaciones aprobadas por la FDA difieren según el medicamento y pueden cambiar con el tiempo. Esto es educación general, no consejo médico. {{TODO: cite source}}",
        },
      },
      {
        kind: "answer",
        heading: "¿Cuál es más eficaz para bajar de peso?",
        body: "No hay una respuesta universal. La eficacia depende de la persona, del producto y la dosis específicos, la adherencia y el programa en general. Existen comparaciones clínicas directas, pero los resultados varían de persona a persona, y la mejor opción es la que un proveedor con licencia determine apropiada y segura para ti. {{TODO: cite source}}",
      },
      {
        kind: "list",
        heading: "¿Cómo elegir entre ellas?",
        body: "La elección es una decisión clínica tomada con un proveedor con licencia, que considera factores como:",
        items: [
          "Tu historial de salud, condiciones y medicamentos actuales",
          "Tus objetivos y tu tolerancia a posibles efectos secundarios",
          "Si un producto está aprobado por la FDA para tu uso previsto",
          "Disponibilidad, costo y consideraciones de seguro",
          "El criterio clínico general del proveedor",
        ],
      },
    ],
    disclaimer:
      "Este artículo es educación general, no consejo médico, y no reemplaza una consulta con un proveedor con licencia. Ambos medicamentos son solo con receta y requieren supervisión clínica. Las versiones compuestas no están aprobadas por la FDA, y los medicamentos compuestos no son revisados por la FDA en cuanto a seguridad, eficacia o calidad. Los resultados individuales varían; no se garantiza ningún resultado.",
    faq: [
      {
        q: "¿La tirzepatida es mejor que la semaglutida?",
        a: "No necesariamente. La tirzepatida actúa sobre dos vías hormonales y la semaglutida sobre una, pero la mejor opción depende de tu salud, objetivos, tolerancia y de lo que un proveedor con licencia determine apropiado. Ambas son opciones eficaces para muchas personas. La elección correcta es individualizada y se toma con guía clínica.",
      },
      {
        q: "¿La semaglutida y la tirzepatida son el mismo medicamento?",
        a: "No. Son medicamentos diferentes con mecanismos distintos. La semaglutida es un agonista del receptor GLP-1, mientras que la tirzepatida es un agonista dual GLP-1/GIP que actúa sobre una segunda hormona. Ambas son inyecciones semanales usadas bajo supervisión médica, pero son fármacos distintos con aprobaciones y nombres separados.",
      },
      {
        q: "¿Se puede cambiar de uno al otro?",
        a: "Cambiar es una decisión clínica que solo un proveedor con licencia debe tomar y supervisar, según tu respuesta, tolerancia y objetivos. Nunca inicies, detengas ni cambies medicamentos recetados por tu cuenta. Si estás considerando un cambio, habla con tu proveedor, que puede ajustar tu plan de forma segura y monitorear la transición.",
      },
      {
        q: "¿Ambas causan los mismos efectos secundarios?",
        a: "Ambas suelen causar efectos secundarios gastrointestinales — náuseas, estreñimiento o diarrea — usualmente leves y más notables al inicio cuando aumentan las dosis. Con cualquiera son posibles efectos menos comunes pero más graves. Tu proveedor revisa tus riesgos, te monitorea con el tiempo y ajusta el plan para priorizar la seguridad.",
      },
      {
        q: "¿Puedo obtener un programa de control de peso en San Antonio?",
        a: "Sí. Us To You Mobile Health ofrece control de peso con supervisión médica a domicilio en San Antonio, con evaluación, recetas cuando es apropiado y seguimiento de un enfermero practicante certificado con supervisión de un médico Director Médico. Una evaluación clínica determina si la semaglutida, la tirzepatida u otro enfoque es adecuado para ti.",
      },
    ],
  },

  "how-glp1-weight-loss-works": {
    metaTitle: "Cómo funciona el medicamento GLP-1 para bajar de peso (Guía)",
    metaDescription:
      "Cómo los medicamentos GLP-1 apoyan la pérdida de peso — el mecanismo, candidatura general, efectos secundarios y cómo es un programa con supervisión médica. Solo educativo; consulta a un proveedor con licencia.",
    h1: "¿Cómo funciona el medicamento GLP-1 para bajar de peso?",
    summary:
      "El mecanismo detrás de los medicamentos GLP-1 y qué implica un tratamiento supervisado.",
    answer:
      "Los medicamentos GLP-1 son fármacos recetados que imitan una hormona intestinal natural (péptido similar al glucagón tipo 1) para reducir el apetito, retrasar el vaciado del estómago y ayudar a regular el azúcar en sangre. Usados dentro de un programa con supervisión médica junto con cambios de nutrición y actividad, pueden apoyar la pérdida de peso en adultos elegibles. Un proveedor con licencia decide si el tratamiento es apropiado.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué es el GLP-1?",
        body: "El GLP-1 (péptido similar al glucagón tipo 1) es una hormona que tu intestino libera después de comer. Señala saciedad al cerebro, retrasa la rapidez con que se vacía el estómago e induce al páncreas a liberar insulina. Los medicamentos GLP-1 son versiones de laboratorio que amplifican estas señales naturales, por eso pueden reducir el apetito y el consumo de alimentos.",
      },
      {
        kind: "list",
        heading: "¿Cómo causa pérdida de peso el medicamento GLP-1?",
        body: "Los medicamentos GLP-1 apoyan la pérdida de peso principalmente al reducir el apetito para que comas menos de forma natural. En concreto:",
        items: [
          "Reducen el apetito al actuar sobre los centros del hambre en el cerebro",
          "Retrasan el vaciado gástrico, para que te sientas lleno más tiempo",
          "Ayudan a regular el azúcar en sangre, lo que puede reducir los antojos",
          "Apoyan — pero no reemplazan — los cambios de nutrición y actividad",
        ],
      },
      {
        kind: "answer",
        heading: "¿Quién es candidato para la terapia GLP-1?",
        body: "La candidatura la determina un proveedor con licencia según tu historial de salud, condiciones actuales, medicamentos y objetivos — no todos califican. Los medicamentos GLP-1 generalmente se consideran para adultos que cumplen criterios clínicos específicos, y no son apropiados durante el embarazo ni con ciertas condiciones. Solo una evaluación clínica puede determinar si el tratamiento es adecuado para ti.",
      },
      {
        kind: "steps",
        heading: "¿Cómo es un programa GLP-1 con supervisión médica?",
        body: "Un programa responsable se construye en torno a la supervisión clínica, no solo una receta.",
        steps: [
          {
            title: "Evaluación",
            body: "Un proveedor con licencia revisa tu historial, medicamentos y objetivos, y ordena laboratorios cuando es apropiado para determinar si el tratamiento es adecuado.",
          },
          {
            title: "Plan personalizado",
            body: "Si es apropiado, tu proveedor crea un plan que combina el medicamento con apoyo de nutrición, actividad y conducta, y explica los beneficios, riesgos y alternativas.",
          },
          {
            title: "Monitoreo y seguimiento",
            body: "Los seguimientos regulares rastrean tu progreso, tolerancia y cualquier efecto secundario, para ajustar el plan con el tiempo y priorizar la seguridad.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "¿Cuáles son los efectos secundarios comunes de los medicamentos GLP-1?",
        body: "Los efectos secundarios más reportados son gastrointestinales — náuseas, estreñimiento, diarrea o malestar estomacal — y usualmente son leves y más notables al inicio del tratamiento cuando aumentan las dosis. Los efectos más graves son menos comunes. Como las respuestas individuales varían, cualquier efecto secundario debe conversarse con tu proveedor, que puede ajustar el plan.",
      },
    ],
    disclaimer:
      "Este artículo es educación general, no consejo médico, y no reemplaza una consulta con un proveedor con licencia. Los medicamentos GLP-1 requieren receta y supervisión clínica. Los medicamentos GLP-1 compuestos no están aprobados por la FDA, y los medicamentos compuestos no son revisados por la FDA en cuanto a seguridad, eficacia o calidad. Los resultados individuales varían; no se garantiza ningún resultado.",
    faq: [
      {
        q: "¿Funcionan los medicamentos GLP-1 sin dieta y ejercicio?",
        a: "Los medicamentos GLP-1 funcionan mejor como parte de un programa completo que incluye nutrición, actividad física y cambios de conducta. El medicamento reduce el apetito, pero los resultados duraderos dependen de hábitos sostenibles. La mayoría de los programas supervisados combinan el medicamento con asesoría, y un proveedor con licencia monitorea el progreso y ajusta el plan.",
      },
      {
        q: "¿Qué tan rápido ocurre la pérdida de peso con GLP-1?",
        a: "El ritmo varía mucho de persona a persona y depende del medicamento, del esquema de dosis que fije tu proveedor y de tu plan general. Los proveedores suelen aumentar las dosis gradualmente para mejorar la tolerancia, así que los cambios tienden a ser constantes, no repentinos. Como los resultados no están garantizados, tu proveedor rastrea el progreso.",
      },
      {
        q: "¿Se recupera el peso al dejarlo?",
        a: "Algunas personas recuperan peso tras dejar el medicamento GLP-1, especialmente sin cambios de estilo de vida duraderos, porque las señales del apetito regresan. Por eso los programas supervisados enfatizan la nutrición, la actividad y la conducta junto con el medicamento. Tu proveedor puede conversar estrategias a largo plazo y qué esperar si el tratamiento termina.",
      },
      {
        q: "¿Son seguros los medicamentos GLP-1?",
        a: "Los medicamentos GLP-1 son fármacos recetados que deben usarse solo bajo supervisión clínica. Los efectos secundarios comunes son gastrointestinales y usualmente leves, mientras que los graves son menos comunes. No son apropiados para todos, incluido el embarazo o ciertas condiciones. Un proveedor con licencia evalúa los beneficios y riesgos para tu situación específica.",
      },
      {
        q: "¿Puedo recibir tratamiento GLP-1 en casa en San Antonio?",
        a: "Sí. Us To You Mobile Health ofrece control de peso con supervisión médica en tu hogar en San Antonio, incluyendo evaluación, recetas cuando es apropiado y seguimiento por un enfermero practicante certificado con supervisión de un médico Director Médico. Una evaluación clínica determina si la terapia GLP-1 es adecuada para ti.",
      },
    ],
  },

  "iv-therapy-explained": {
    metaTitle: "Terapia intravenosa explicada: qué es y cómo funciona (Guía)",
    metaDescription:
      "Qué es la terapia intravenosa, tipos comunes de sueros, qué esperar en una visita a domicilio y sus beneficios y límites. Conservadora y educativa — la terapia IV es un servicio de bienestar, no una cura.",
    h1: "¿Qué es la terapia intravenosa y cómo funciona?",
    summary:
      "Qué es la terapia IV, los tipos comunes de sueros y qué esperar en una visita a domicilio.",
    answer:
      "La terapia intravenosa (IV) administra líquidos, electrolitos, vitaminas o minerales directamente en una vena, permitiendo una absorción rápida en comparación con la vía oral. Se usa comúnmente para hidratación y apoyo de bienestar. La terapia IV la administra un clínico capacitado tras una revisión de salud y no es un tratamiento ni cura para condiciones médicas.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué es la terapia intravenosa?",
        body: "La terapia IV es la administración de una solución estéril — usualmente solución salina con electrolitos, y a veces vitaminas o minerales añadidos — directamente al torrente sanguíneo a través de un pequeño catéter colocado en una vena. Como evita el sistema digestivo, el contenido se absorbe rápida y completamente. Un clínico capacitado selecciona, coloca y monitorea la infusión.",
      },
      {
        kind: "list",
        heading: "¿Cuáles son los tipos comunes de sueros IV?",
        body: "Los sueros a domicilio suelen organizarse en torno a objetivos generales como:",
        items: [
          "Hidratación — solución salina y electrolitos para reponer líquidos",
          "Recuperación — líquidos con vitaminas B y minerales tras esfuerzo o viaje",
          "Apoyo inmunológico — vitamina C, zinc y vitaminas B",
          "Energía — mezclas de complejo B y B12",
          "{{TODO: confirmar el menú exacto de IV a domicilio ofrecido}}",
        ],
      },
      {
        kind: "steps",
        heading: "¿Qué ocurre durante una visita de terapia IV a domicilio?",
        steps: [
          {
            title: "Revisión de salud",
            body: "Un clínico revisa tu historial de salud y tus objetivos para confirmar que la terapia IV es apropiada y elegir un suero adecuado.",
          },
          {
            title: "Colocación",
            body: "Tras limpiar el sitio, el clínico coloca un pequeño catéter IV — usualmente en el brazo — similar a una extracción de sangre de rutina.",
          },
          {
            title: "Infusión y monitoreo",
            body: "Los líquidos corren durante unos 30 a 60 minutos mientras el clínico te monitorea. Puedes relajarte en casa, y el catéter se retira al terminar.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "¿Cuáles son los beneficios y límites de la terapia IV?",
        body: "La terapia IV puede rehidratar rápidamente y administrar líquidos y nutrientes de forma eficiente, lo que algunas personas encuentran útil tras deshidratación, viajes o actividad intensa. Los beneficios descritos por los proveedores son generales, no garantizados, y varían por persona. Es importante: la terapia IV es un servicio de bienestar — no trata, cura ni previene condiciones médicas y no sustituye la atención primaria.",
      },
      {
        kind: "answer",
        heading: "¿Es segura la terapia IV?",
        body: "La terapia IV generalmente se considera segura cuando la administra un clínico capacitado tras una revisión de salud, pero no es apropiada para todos. Ciertas condiciones cardíacas, renales u otras pueden hacerla insegura, y toda IV conlleva pequeños riesgos como moretones o infección en el sitio. Una evaluación clínica ayuda a determinar si es adecuada para ti.",
      },
    ],
    disclaimer:
      "Este artículo es para educación general y no es consejo médico. La terapia IV es un servicio de bienestar, no un tratamiento para condiciones médicas, y los beneficios no están garantizados. Debe administrarla un clínico capacitado tras una revisión de salud. Consulta a un proveedor con licencia sobre si la terapia IV es apropiada para ti.",
    faq: [
      {
        q: "¿Cuánto dura la terapia IV?",
        a: "La mayoría de las sesiones de terapia IV duran entre 30 y 60 minutos una vez colocada la vía, según el volumen de líquido y el suero específico. Las visitas a domicilio también incluyen tiempo para una revisión de salud y preparación. Puedes sentarte cómodamente y relajarte mientras corre la infusión, y luego continuar con tu día.",
      },
      {
        q: "¿Duele una IV?",
        a: "Sentirás un breve pinchazo al insertar el catéter, similar a una extracción de sangre de rutina, y la mayoría de las personas están cómodas el resto de la sesión. Pueden aparecer moretones leves o sensibilidad en el sitio después. Un clínico capacitado coloca y monitorea la IV para mantenerte lo más cómodo posible.",
      },
      {
        q: "¿Con qué frecuencia se puede recibir terapia IV?",
        a: "La frecuencia depende de tus objetivos, tu salud y la guía de un clínico — no hay un único esquema recomendado para las IV de bienestar. Como la terapia IV no es un tratamiento para condiciones médicas, más no es necesariamente mejor. Un proveedor con licencia puede ayudarte a decidir si y con qué frecuencia tiene sentido.",
      },
      {
        q: "¿Realmente funciona la terapia IV?",
        a: "La terapia IV rehidrata de forma confiable y administra líquidos y nutrientes directamente al torrente sanguíneo. Más allá de la hidratación, muchos beneficios de bienestar se describen de forma general y no están garantizados, y la evidencia varía. Es mejor verla como hidratación y apoyo de nutrientes convenientes — no una cura — y no reemplaza una dieta equilibrada ni la atención médica.",
      },
      {
        q: "¿Puedo recibir terapia IV en casa en San Antonio?",
        a: "Sí. Us To You Mobile Health lleva la terapia IV a tu hogar en San Antonio. Un enfermero practicante certificado revisa tu salud, coloca la vía y monitorea la sesión, para que recibas hidratación y apoyo de bienestar convenientes sin visitar una clínica ni un bar de sueros.",
      },
    ],
  },

  "b12-injections-explained": {
    metaTitle: "Inyecciones de B12 explicadas: usos, beneficios y seguridad (Guía)",
    metaDescription:
      "Qué son las inyecciones de B12, quién puede beneficiarse, qué esperar y seguridad. Conservadora y educativa — las inyecciones de B12 ayudan más cuando los niveles están bajos; los beneficios no están garantizados para todos.",
    h1: "¿Qué son las inyecciones de B12 y para qué se usan?",
    summary:
      "Qué hacen las inyecciones de vitamina B12, quién se beneficia más y qué esperar en una visita.",
    answer:
      "Una inyección de B12 administra vitamina B12 (cobalamina) en el músculo o bajo la piel para apoyar el metabolismo energético, la producción de glóbulos rojos y la función nerviosa. Son más beneficiosas para personas con niveles bajos de B12 por edad, dieta o problemas de absorción. Un proveedor confirma si conviene hacer pruebas o aplicar inyecciones.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué es la vitamina B12 y por qué importa?",
        body: "La vitamina B12 (cobalamina) es un nutriente esencial que tu cuerpo necesita para producir glóbulos rojos, mantener nervios sanos y convertir los alimentos en energía. El cuerpo no la produce, por lo que debe provenir de los alimentos o suplementos. Los niveles bajos pueden causar fatiga, debilidad o síntomas nerviosos, por lo que algunas personas se benefician de suplementación.",
      },
      {
        kind: "answer",
        heading: "¿Cómo funcionan las inyecciones de B12?",
        body: "Las inyecciones de B12 administran la vitamina directamente en el músculo o bajo la piel, evitando el tracto digestivo. Esto es útil para personas que no absorben bien la B12 de los alimentos o las pastillas — por ejemplo, por edad, ciertas condiciones o algunos medicamentos. Para ellas, las inyecciones pueden elevar los niveles de B12 de forma más confiable que los suplementos orales.",
      },
      {
        kind: "list",
        heading: "¿Quién podría beneficiarse de las inyecciones de B12?",
        body: "Las inyecciones de B12 son más útiles para personas con niveles bajos o límite, como:",
        items: [
          "Adultos mayores, que absorben la B12 con menos eficiencia",
          "Personas que siguen dietas veganas o vegetarianas",
          "Quienes tienen condiciones de absorción o tras ciertas cirugías",
          "Cualquiera con deficiencia de B12 diagnosticada por un proveedor",
        ],
      },
      {
        kind: "steps",
        heading: "¿Qué ocurre en una visita de B12 a domicilio?",
        steps: [
          {
            title: "Revisión de salud",
            body: "Un clínico revisa tus síntomas, dieta e historial, y conversa si es apropiado medir tu nivel de B12.",
          },
          {
            title: "Inyección",
            body: "Si es adecuado, el clínico aplica una inyección rápida, usualmente en la parte superior del brazo — toma solo un momento.",
          },
          {
            title: "Plan",
            body: "Tu proveedor recomienda si repetir las inyecciones y con qué frecuencia, según tus necesidades y cualquier resultado de laboratorio.",
          },
        ],
      },
      {
        kind: "answer",
        heading: "¿Son seguras las inyecciones de B12 y dan energía?",
        body: "La vitamina B12 es soluble en agua y generalmente bien tolerada; el cuerpo elimina el exceso, por lo que los efectos secundarios son poco comunes y usualmente leves, como dolor en el sitio de la inyección. Si la fatiga se debe a B12 baja, corregirla puede mejorar la energía — pero si tus niveles ya son normales, la B12 adicional difícilmente ayudará. Los beneficios no están garantizados.",
      },
    ],
    disclaimer:
      "Este artículo es educación general, no consejo médico. Las inyecciones de B12 son más beneficiosas para personas con niveles bajos de B12, y los beneficios no están garantizados para todos. Las inyecciones deben seguir a una revisión de salud. Consulta a un proveedor con licencia sobre pruebas y si las inyecciones de B12 son apropiadas para ti.",
    faq: [
      {
        q: "¿Las inyecciones de B12 dan energía?",
        a: "Si tu fatiga se relaciona con una deficiencia de B12, corregir los niveles bajos puede mejorar la energía y el bienestar. Si tu B12 ya está en el rango normal, la B12 adicional difícilmente aumentará la energía, ya que el cuerpo simplemente elimina el exceso. Un proveedor puede verificar si la B12 baja te está afectando.",
      },
      {
        q: "¿Con qué frecuencia se necesitan inyecciones de B12?",
        a: "Depende de la razón para suplementar y de tus niveles de B12. Algunas personas necesitan inyecciones más frecuentes al inicio y luego un esquema de mantenimiento; otras solo ocasionalmente. No hay un esquema universal. Un proveedor con licencia recomienda un plan según tus síntomas, historial y resultados de laboratorio cuando corresponde.",
      },
      {
        q: "¿Son mejores las inyecciones de B12 que las pastillas?",
        a: "Para personas que absorben la B12 normalmente, los suplementos orales suelen funcionar bien. Las inyecciones son especialmente útiles cuando la absorción está afectada — por edad, ciertas condiciones o algunos medicamentos — porque evitan el sistema digestivo. La mejor opción depende de tu situación, que un proveedor puede ayudarte a determinar tras una revisión.",
      },
      {
        q: "¿Hay efectos secundarios?",
        a: "La B12 es soluble en agua y generalmente bien tolerada, por lo que los efectos secundarios son poco comunes y usualmente menores, como dolor, enrojecimiento o hinchazón temporal en el sitio de la inyección. Las reacciones graves son raras. Como las situaciones individuales difieren, un clínico revisa tu historial primero y puede responder dudas sobre tus riesgos específicos.",
      },
      {
        q: "¿Puedo recibir inyecciones de B12 en casa en San Antonio?",
        a: "Sí. Us To You Mobile Health ofrece inyecciones de B12 a domicilio en San Antonio, aplicadas por un enfermero practicante certificado tras una breve revisión de salud. Puede ser una visita individual rápida o añadirse a otra atención a domicilio, para que te saltes por completo la sala de espera de la clínica.",
      },
    ],
  },

  "peptide-therapy-explained": {
    metaTitle: "Terapia con péptidos explicada: qué es y qué saber (Guía)",
    metaDescription:
      "Qué es la terapia con péptidos, cómo se usa en la medicina del bienestar y qué saber antes de considerarla. Conservadora y honesta — muchos péptidos no están aprobados por la FDA y la evidencia varía.",
    h1: "¿Qué es la terapia con péptidos?",
    summary:
      "Qué son los péptidos, cómo se usan y las advertencias importantes a entender primero.",
    answer:
      "La terapia con péptidos es el uso clínico de péptidos — cadenas cortas de aminoácidos que actúan como moléculas de señalización en el cuerpo — para apoyar objetivos de bienestar específicos como la recuperación. Como la evidencia para algunos usos es limitada y muchos productos de péptidos no están aprobados por la FDA, el tratamiento debe seguir a una evaluación clínica y supervisión continua del proveedor.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué son los péptidos?",
        body: "Los péptidos son cadenas cortas de aminoácidos — los componentes de las proteínas — que actúan como mensajeros en el cuerpo, influyendo en procesos como el metabolismo, la reparación y la señalización. El cuerpo produce muchos péptidos de forma natural. En un entorno clínico, ciertos péptidos pueden recetarse para apoyar objetivos de bienestar específicos, siempre bajo supervisión profesional.",
      },
      {
        kind: "answer",
        heading: "¿Cómo se usa la terapia con péptidos?",
        body: "En la medicina del bienestar, ciertos péptidos se usan a veces para apoyar objetivos como la recuperación de tejidos y el bienestar general. Como es un área en evolución con niveles de evidencia variables, el uso responsable significa que un proveedor evalúa si un péptido es apropiado, explica lo que está y no está bien establecido, y monitorea tu respuesta con el tiempo.",
      },
      {
        kind: "list",
        heading: "¿Qué debes saber antes de considerar la terapia con péptidos?",
        body: "Algunos puntos importantes a entender:",
        items: [
          "Muchos productos de péptidos no están aprobados por la FDA, y la evidencia para algunos usos es limitada o emergente",
          "La calidad y el origen varían, por lo que la supervisión clínica importa",
          "Los péptidos requieren una evaluación — no son apropiados para todos",
          "Los resultados varían y no están garantizados",
          "Los proveedores honestos establecen expectativas realistas",
        ],
      },
      {
        kind: "steps",
        heading: "¿Cómo es un programa de péptidos responsable?",
        steps: [
          {
            title: "Evaluación",
            body: "Un proveedor con licencia revisa tu historial, objetivos y medicamentos para determinar si un protocolo de péptidos es razonable y seguro.",
          },
          {
            title: "Plan informado",
            body: "Si es apropiado, tu proveedor explica la evidencia actual, los posibles riesgos y las alternativas, y deciden juntos.",
          },
          {
            title: "Monitoreo",
            body: "Tu proveedor monitorea tu respuesta con el tiempo y ajusta o detiene el plan según se necesite, priorizando la seguridad.",
          },
        ],
      },
    ],
    disclaimer:
      "Este artículo es educación general, no consejo médico. Muchos productos de péptidos no están aprobados por la FDA, y la evidencia para algunos usos es limitada o emergente. La terapia con péptidos requiere una evaluación clínica y supervisión del proveedor, no es apropiada para todos y no afirma tratar, curar ni prevenir ninguna enfermedad. Los resultados individuales varían.",
    faq: [
      {
        q: "¿Los péptidos están aprobados por la FDA?",
        a: "Algunos péptidos están aprobados por la FDA para usos médicos específicos, pero muchos productos comercializados para el bienestar no lo están, y la evidencia para algunos usos es limitada o aún emergente. Un proveedor responsable es transparente sobre lo que está y no está establecido y recomienda tratamiento solo tras una evaluación. Siempre conversa cualquier péptido con un proveedor con licencia primero.",
      },
      {
        q: "¿Son seguros los péptidos?",
        a: "La seguridad depende del péptido específico, su origen y calidad, la dosis que determine un proveedor y tu salud. Como la supervisión y la calidad del producto varían, los péptidos deben usarse solo bajo supervisión clínica tras una evaluación. No son apropiados para todos, incluido el embarazo o ciertas condiciones.",
      },
      {
        q: "¿Para qué puede ayudar la terapia con péptidos?",
        a: "En la medicina del bienestar, ciertos péptidos se usan para apoyar objetivos como la recuperación y el bienestar general. Sin embargo, la evidencia varía y no se garantiza ningún resultado. Los proveedores responsables evitan exagerar los beneficios, establecen expectativas realistas y recomiendan péptidos solo cuando una evaluación clínica sugiere que pueden ser razonables y seguros para ti.",
      },
      {
        q: "¿Quién no debería usar péptidos?",
        a: "La terapia con péptidos no es apropiada durante el embarazo o la lactancia, ni para personas con ciertas condiciones médicas, y puede interactuar con otros tratamientos. La candidatura la determina un proveedor con licencia tras revisar tu historial. Si un protocolo no es adecuado, tu proveedor debería conversar contigo alternativas más seguras y mejor establecidas.",
      },
      {
        q: "¿Puedo recibir terapia con péptidos en San Antonio?",
        a: "Sí. Us To You Mobile Health ofrece terapia con péptidos conservadora y evaluada por el proveedor a domicilio en San Antonio. Un enfermero practicante certificado, con supervisión de un médico Director Médico, evalúa si un protocolo es apropiado, explica la evidencia y monitorea tu respuesta — para que la atención se mantenga fundamentada y supervisada.",
      },
    ],
  },

  "house-call-doctor-vs-nurse-practitioner-san-antonio": {
    metaTitle: "Médico a domicilio vs. enfermero practicante en San Antonio (Guía)",
    metaDescription:
      "Qué significa realmente un 'médico a domicilio', cómo se comparan los enfermeros practicantes con los médicos y quién realiza tu visita a domicilio en San Antonio — explicado con honestidad. Solo educativo.",
    h1: "Médico a domicilio vs. enfermero practicante en San Antonio: ¿cuál es la diferencia?",
    summary:
      "Qué significa realmente 'médico a domicilio' y quién realiza de verdad tu visita a domicilio.",
    answer:
      "'Médico a domicilio' es un término popular para la atención médica brindada en casa, pero el clínico que visita no siempre es un médico. En San Antonio, Us To You Mobile Health brinda visitas a domicilio a través de un enfermero practicante certificado (FNP-BC), respaldado por un médico Director Médico colaborador. Esto es lo que significa para tu atención.",
    blocks: [
      {
        kind: "answer",
        heading: "¿Qué es un 'médico a domicilio'?",
        body: "'Médico a domicilio' es una frase cotidiana para un clínico que va a tu casa en lugar de verte en una clínica. Históricamente significaba un médico, pero hoy las visitas médicas a domicilio también las brindan comúnmente enfermeros practicantes y asistentes médicos. El término describe la conveniencia de la visita más que una credencial específica.",
      },
      {
        kind: "answer",
        heading: "¿Qué es un enfermero practicante (FNP-BC)?",
        body: "Un enfermero practicante (NP) es un enfermero registrado de práctica avanzada con formación clínica de posgrado. Un enfermero practicante familiar certificado (FNP-BC) está acreditado para atender a pacientes de todas las edades — diagnosticando enfermedades, ordenando e interpretando pruebas, creando planes de tratamiento y recetando medicamentos. Los NP brindan atención primaria y de bienestar en muchos entornos, incluido el hogar.",
      },
      {
        kind: "table",
        heading: "Enfermero practicante vs. médico: cómo se comparan",
        body: "Ambos son clínicos con licencia. Esta tabla resume diferencias generales y cómo funcionan los roles en nuestra práctica.",
        table: {
          caption: "Comparación de enfermero practicante vs. médico",
          columnHeaders: ["", "Enfermero practicante (FNP-BC)", "Médico (MD/DO)"],
          rows: [
            {
              label: "Formación",
              cells: [
                "Título de posgrado en enfermería más certificación nacional",
                "Escuela de medicina más residencia",
              ],
            },
            {
              label: "Alcance principal",
              cells: [
                "Diagnostica, ordena e interpreta pruebas, receta, maneja la atención",
                "Diagnostica, ordena e interpreta pruebas, receta, maneja la atención; mayor alcance quirúrgico y de especialidad",
              ],
            },
            {
              label: "En Texas",
              cells: [
                "Ejerce en colaboración con un médico (Director Médico)",
                "Puede colaborar con o supervisar a enfermeros practicantes",
              ],
            },
            {
              label: "En Us To You Mobile Health",
              cells: [
                "Realiza tus visitas a domicilio",
                "Funge como Director Médico, brindando supervisión — no realiza las visitas",
              ],
            },
          ],
          footnote:
            "Los roles y las reglas de alcance de práctica varían por estado y cambian con el tiempo. {{TODO: cite source}}",
        },
      },
      {
        kind: "answer",
        heading: "¿Quién realiza mi visita a domicilio en Us To You Mobile Health?",
        body: "Tus visitas a domicilio las realiza Marcus De La Fuente, un enfermero practicante familiar certificado (FNP-BC). Trabaja en colaboración con un médico con licencia que funge como nuestro Director Médico, brindando supervisión clínica según lo requerido para las prácticas de enfermeros practicantes en Texas. El Director Médico apoya la calidad de la atención pero no realiza personalmente las visitas de rutina.",
      },
      {
        kind: "list",
        heading: "¿Importa si un médico o un NP hace la visita a domicilio?",
        body: "Para la mayoría de la atención primaria y de bienestar, lo que más importa es una atención segura, atenta y con licencia, y un cuerpo creciente de investigación respalda resultados de alta calidad de la atención primaria dirigida por enfermeros practicantes {{TODO: cite source}}. Aspectos clave a buscar:",
        items: [
          "Un clínico con licencia y certificación",
          "Colaboración o supervisión médica donde se requiere",
          "Comunicación clara y tiempo para responder tus preguntas",
          "Referencia apropiada cuando se necesita atención especializada",
        ],
      },
    ],
    disclaimer:
      "Este artículo es educación general, no consejo médico. Los roles de los clínicos y las reglas de alcance de práctica varían por estado y cambian con el tiempo. En Us To You Mobile Health, las visitas a domicilio las realiza un enfermero practicante certificado (FNP-BC) con supervisión de un médico Director Médico; no representamos que un médico realice las visitas. Consulta a un proveedor con licencia para tu atención.",
    faq: [
      {
        q: "¿La visita a domicilio la hace un médico o un enfermero practicante?",
        a: "Depende de la práctica. En Us To You Mobile Health en San Antonio, tu visita a domicilio la realiza un enfermero practicante certificado (FNP-BC), no un médico. Un médico colaborador funge como Director Médico, brindando la supervisión requerida en Texas. Somos transparentes en que un NP — no un MD — brinda tu atención.",
      },
      {
        q: "¿Un enfermero practicante puede diagnosticar y recetar?",
        a: "Sí. Un enfermero practicante certificado puede evaluar síntomas, diagnosticar condiciones, ordenar e interpretar laboratorios, desarrollar planes de tratamiento y recetar medicamentos. En Texas, los NP hacen esto en colaboración con un médico. Esto permite que un FNP-BC sea tu clínico principal para muchas necesidades cotidianas y de bienestar, incluidas las visitas a domicilio.",
      },
      {
        q: "¿La atención dirigida por un NP es tan buena como la de un médico?",
        a: "Para muchas necesidades cotidianas y preventivas, los enfermeros practicantes certificados brindan atención segura y eficaz, y refieren a médicos o especialistas cuando es apropiado. Los factores más importantes son la licencia, la certificación, la supervisión y la comunicación. Las condiciones complejas o muy especializadas pueden requerir un médico, y un buen NP sabe cuándo referir.",
      },
      {
        q: "¿Por qué un enfermero practicante trabaja con un Director Médico?",
        a: "En Texas, los enfermeros practicantes ejercen en colaboración con un médico. El Director Médico brinda supervisión clínica, apoya los protocolos y está disponible para consulta, lo que fortalece la seguridad y la calidad. Este modelo colaborativo permite que un FNP-BC brinde atención conveniente a domicilio mientras se asegura la participación del médico en los estándares clínicos de la práctica.",
      },
      {
        q: "¿Ofrecen visitas a domicilio en San Antonio?",
        a: "Sí. Us To You Mobile Health brinda visitas médicas a domicilio en San Antonio, realizadas por un enfermero practicante certificado (FNP-BC) con supervisión de un médico Director Médico. Los servicios van desde la atención primaria hasta tratamientos de bienestar, todo en la comodidad de tu hogar — la conveniencia de una visita a domicilio, con atención transparente y con licencia.",
      },
    ],
  },
};

export const guides: Record<Lang, Record<string, Guide>> = { en, es };
