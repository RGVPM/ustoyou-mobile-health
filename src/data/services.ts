/**
 * Service "money pages" content. Each entry is fully typed and drives both the
 * /services hub cards and the /services/[slug] detail pages, plus their
 * per-page metadata and JSON-LD.
 *
 * Pricing fields are intentionally `TODO:` placeholders — the client confirms
 * real numbers before launch. Placeholders render visibly on the page AND are
 * pruned from schema so we never publish unconfirmed prices.
 */

export type FAQ = { q: string; a: string };

export type PriceRow = { label: string; price: string; note?: string };

export type Service = {
  slug: string;
  /** Icon key — see components/icons in lucide. */
  icon: string;
  /** Short name for cards/nav. */
  name: string;
  /** Card one-liner. */
  cardSummary: string;
  /** True = clinical procedure/therapy → adds MedicalProcedure to JSON-LD. */
  isProcedure?: boolean;
  /** Marks the #1 differentiator service. */
  lead?: boolean;
  /** SEO. */
  metaTitle: string;
  metaDescription: string;
  /** Page H1 (one per page). */
  h1: string;
  /** 1–2 sentence extractable snippet shown at the very top of the page. */
  summary: string;
  /** Entity-style definition paragraph (GEO). */
  definition: string;
  /** What it treats / covers. */
  treats: string[];
  /** What's included. */
  included: string[];
  /** Numbered "how it works" steps. */
  howItWorks: { title: string; body: string }[];
  /** Who it's for. */
  whoFor: string[];
  /** Transparent pricing snapshot (TODO placeholders). */
  pricing: PriceRow[];
  /** Trust signals specific to this service. */
  trust: string[];
  /** 2–3 related service slugs for internal linking. */
  related: string[];
  /** Page-specific FAQ (FAQPage schema). */
  faq: FAQ[];
  /** Primary keywords (used for context, not stuffed). */
  keywords: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "sick-visits",
    icon: "stethoscope",
    name: "Sick Visits & Urgent Care at Home",
    cardSummary:
      "COVID, flu, strep, RSV, sinus, UTIs, ear infections — diagnosed and treated in your living room.",
    lead: true,
    metaTitle: "Mobile Doctor & At-Home Sick Visits in San Antonio | Us To You Mobile Health",
    metaDescription:
      "Skip the waiting room. A board-certified FNP-BC comes to your San Antonio home for flu, COVID, strep, RSV, sinus infections, UTIs and more — evenings until 10 PM.",
    h1: "At-Home Sick Visits & Urgent Care in San Antonio",
    summary:
      "Us To You Mobile Health sends a board-certified nurse practitioner to your San Antonio home to diagnose and treat common illnesses — flu, COVID, strep, RSV, sinus infections, UTIs and ear infections — with same-day, evening, and weekend availability.",
    definition:
      "An at-home sick visit is an in-person urgent-care appointment delivered in your home by a board-certified provider. You get the same exam, rapid testing, and prescriptions you'd expect at an urgent care clinic — without the waiting room, the exposure to other sick patients, or the drive.",
    treats: [
      "Cold, flu & COVID-19 (with rapid testing)",
      "Strep throat & sore throat",
      "RSV & respiratory infections",
      "Sinus infections",
      "Urinary tract infections (UTIs)",
      "Ear infections",
      "Bronchitis & persistent cough",
      "Nausea, vomiting & dehydration",
      "Minor injuries, cuts & sprains",
      "Allergic reactions & rashes",
    ],
    included: [
      "Full in-person exam by an FNP-BC",
      "Rapid in-home testing (flu, COVID, strep as needed)",
      "Prescriptions sent to your pharmacy",
      "A clear treatment plan you can follow at home",
      "Coordination with your primary care provider on request",
    ],
    howItWorks: [
      {
        title: "Book or call",
        body: "Request a visit online or call (210) 420-0210. We confirm your symptoms and a visit window — often same-day.",
      },
      {
        title: "We come to you",
        body: "A board-certified nurse practitioner arrives at your home with everything needed to examine, test, and treat.",
      },
      {
        title: "Treated at home",
        body: "You get a diagnosis, prescriptions sent to your pharmacy, and a written plan — no waiting room, no ER bill.",
      },
    ],
    whoFor: [
      "Busy parents who can't sit in a waiting room with a sick child",
      "Anyone too unwell to drive to urgent care",
      "People who want to avoid exposure to other sick patients",
      "After-hours symptoms that can't wait for a PCP appointment",
    ],
    pricing: [
      { label: "At-home sick visit", price: "TODO: confirm flat visit price", note: "Flat fee, no surprise bills" },
      { label: "Rapid test add-on (flu / COVID / strep)", price: "TODO: confirm test pricing" },
    ],
    trust: [
      "Board-certified FNP-BC — not just nurses",
      "Strict aseptic technique on every visit",
      "Transparent flat pricing, no facility fees",
      "Evenings until 10 PM, Saturdays too",
    ],
    related: ["pediatric-family-care", "iv-therapy", "sports-physicals"],
    faq: [
      {
        q: "Does a doctor really come to my house in San Antonio?",
        a: "Yes. A board-certified family nurse practitioner (FNP-BC) travels to your home across San Antonio and greater Bexar County. You get an in-person exam, testing, and treatment in your living room — typically same-day, with evening and weekend availability.",
      },
      {
        q: "How fast can someone come for a sick visit?",
        a: "Most sick visits are same-day. Call (210) 420-0210 and we'll give you a visit window. We're available Monday–Friday until 10 PM and Saturday until 2 PM, so after-work and evening symptoms are covered.",
      },
      {
        q: "How much does a mobile sick visit cost?",
        a: "We use transparent flat pricing with no facility or surprise fees, and we accept FSA/HSA cards. Exact pricing is confirmed when you book — TODO: insert flat visit price once finalized.",
      },
      {
        q: "When should I go to the ER instead of booking a house call?",
        a: "Call 911 or go to the ER for chest pain, difficulty breathing, severe bleeding, stroke symptoms, or any life-threatening emergency. House calls are ideal for non-emergency illnesses like flu, strep, UTIs, and ear infections.",
      },
    ],
    keywords: [
      "mobile doctor San Antonio",
      "house call doctor San Antonio",
      "at-home sick visit",
      "urgent care at home San Antonio",
      "after-hours doctor San Antonio",
    ],
  },
  {
    slug: "iv-therapy",
    icon: "droplet",
    name: "IV Hydration Therapy",
    cardSummary:
      "Rehydration, immunity, energy, recovery and hangover blends delivered at home by a licensed provider.",
    isProcedure: true,
    metaTitle: "Mobile IV Therapy & Hydration at Home in San Antonio | Us To You Mobile Health",
    metaDescription:
      "Same-day mobile IV hydration therapy in San Antonio. Rehydration, immunity, energy and hangover blends administered at home under board-certified supervision.",
    h1: "Mobile IV Hydration Therapy in San Antonio",
    summary:
      "Us To You Mobile Health delivers IV hydration therapy to your San Antonio home — rehydration, immune-support, energy, recovery, and hangover blends administered with strict aseptic technique under board-certified supervision.",
    definition:
      "Mobile IV therapy is the in-home delivery of fluids, electrolytes, vitamins, and minerals directly into your bloodstream through an IV. Because it bypasses the digestive system, hydration and nutrients are absorbed quickly — useful for dehydration, recovery, and immune support.",
    treats: [
      "Dehydration & fatigue",
      "Hangover recovery",
      "Immune support during cold & flu season",
      "Low energy & burnout",
      "Post-workout & athletic recovery",
      "Migraine & nausea relief",
    ],
    included: [
      "Pre-treatment screening by a licensed provider",
      "Your choice of hydration or vitamin blend",
      "Sterile, single-use IV equipment",
      "In-home administration with aseptic technique",
      "Provider monitoring throughout the drip",
    ],
    howItWorks: [
      { title: "Pick your blend", body: "Tell us your goal — rehydration, immunity, energy, or recovery — and we recommend a blend." },
      { title: "We set up at home", body: "A licensed provider screens you, places the IV with sterile technique, and monitors the drip." },
      { title: "Relax & recover", body: "Most drips take 30–60 minutes. Stay on your couch — we handle everything and clean up after." },
    ],
    whoFor: [
      "People recovering from illness, travel, or a hard night",
      "Athletes and active adults who train hard",
      "Anyone fighting fatigue or seasonal bugs",
      "Busy professionals who can't get to an IV bar",
    ],
    pricing: [
      { label: "Hydration drip", price: "TODO: confirm base IV price" },
      { label: "Vitamin / immunity add-ons", price: "TODO: confirm add-on pricing" },
      { label: "Myers-style blend", price: "TODO: confirm blend pricing" },
    ],
    trust: [
      "Administered under board-certified supervision",
      "Strict aseptic technique, sterile single-use kits",
      "No clinic markup or facility fees",
      "FSA/HSA-friendly where eligible",
    ],
    related: ["sick-visits", "weight-loss", "pediatric-family-care"],
    faq: [
      {
        q: "How fast can I get a mobile IV in San Antonio?",
        a: "Same-day appointments are usually available. Call (210) 420-0210 or book online and a licensed provider comes to your home, often within hours, evenings until 10 PM included.",
      },
      {
        q: "Is in-home IV therapy safe?",
        a: "Yes, when done by a licensed provider. Every visit uses sterile single-use equipment and strict aseptic technique, with a screening beforehand and provider monitoring throughout the drip.",
      },
      {
        q: "How is mobile IV different from an IV bar?",
        a: "You get the same hydration and vitamin blends without leaving home, plus oversight from a board-certified practice rather than a walk-in storefront. No travel, no waiting room, and care coordinated with your health history.",
      },
    ],
    keywords: [
      "mobile IV therapy San Antonio",
      "IV hydration at home San Antonio",
      "hangover IV San Antonio",
      "same-day IV San Antonio",
    ],
  },
  {
    slug: "weight-loss",
    icon: "activity",
    name: "Medical Weight Loss (GLP-1 & GIP)",
    cardSummary:
      "Provider-supervised semaglutide & tirzepatide programs with labs, dosing, and follow-up — at home.",
    isProcedure: true,
    metaTitle: "Semaglutide & GLP-1 Medical Weight Loss in San Antonio | Us To You Mobile Health",
    metaDescription:
      "Provider-supervised medical weight loss in San Antonio with GLP-1 and GIP medications (semaglutide, tirzepatide). Lab guidance, dosing, and follow-up — managed at home.",
    h1: "Medical Weight Loss in San Antonio — GLP-1 & GIP Programs",
    summary:
      "Us To You Mobile Health offers provider-supervised medical weight loss in San Antonio using GLP-1 and GIP medications such as semaglutide and tirzepatide, with eligibility screening, lab guidance, dosing, and ongoing follow-up handled from the comfort of home.",
    definition:
      "Medical weight loss is a physician-supervised program that pairs prescription GLP-1/GIP medications (like semaglutide and tirzepatide) with clinical monitoring. These medications help regulate appetite and blood sugar; under provider supervision they're used as part of a structured, medically responsible plan — not a quick fix.",
    treats: [
      "Difficulty losing weight despite diet and exercise",
      "Appetite and cravings management",
      "Metabolic health and blood-sugar support",
      "Weight regain after prior attempts",
    ],
    included: [
      "Eligibility screening & medical history review",
      "Lab guidance to confirm you're a safe candidate",
      "Prescription GLP-1 / GIP medication where appropriate",
      "Personalized dosing & titration schedule",
      "Regular follow-up and side-effect management",
    ],
    howItWorks: [
      { title: "Consultation", body: "A board-certified provider reviews your history, goals, and labs to confirm you're a candidate for GLP-1/GIP therapy." },
      { title: "Custom plan", body: "We build a personalized, medically supervised plan with the right medication, dose, and titration schedule for you." },
      { title: "Ongoing follow-up", body: "We monitor your progress, adjust dosing, and manage any side effects — with check-ins from home." },
    ],
    whoFor: [
      "Adults who've struggled to lose weight with diet and exercise alone",
      "People who want medical supervision, not a med-spa shortcut",
      "Patients looking for convenient, at-home program management",
      "Anyone wanting their weight-loss plan coordinated with their PCP",
    ],
    pricing: [
      { label: "Initial consult & eligibility", price: "TODO: confirm consult price" },
      { label: "Monthly GLP-1 / GIP program", price: "TODO: confirm monthly program price", note: "Includes medication & follow-up — confirm inclusions" },
    ],
    trust: [
      "Provider-supervised — prescribed and monitored by an FNP-BC",
      "Medically responsible: labs, screening, and follow-up, no miracle claims",
      "Transparent program pricing",
      "Coordinated with your existing primary care provider",
    ],
    related: ["iv-therapy", "sick-visits", "pediatric-family-care"],
    faq: [
      {
        q: "Do you prescribe semaglutide for weight loss in San Antonio?",
        a: "Yes. After an eligibility screening and lab review, a board-certified provider can prescribe GLP-1 medications such as semaglutide, or GIP/GLP-1 medications such as tirzepatide, as part of a supervised medical weight-loss program managed from home.",
      },
      {
        q: "Is GLP-1 weight loss medically supervised?",
        a: "Always. Every program includes a medical history review, lab guidance, a personalized dosing schedule, and regular follow-up to monitor progress and manage side effects. We do not offer medication without supervision.",
      },
      {
        q: "What's the difference between semaglutide and tirzepatide?",
        a: "Semaglutide is a GLP-1 medication; tirzepatide is a dual GIP/GLP-1 medication. Both can support appetite regulation and weight loss. Your provider recommends the right option based on your health history and goals.",
      },
      {
        q: "Do you take FSA or HSA for weight-loss programs?",
        a: "We accept FSA/HSA cards where the service is eligible. Bring your card when you book and we'll let you know what applies. TODO: confirm program-specific FSA/HSA eligibility with client.",
      },
    ],
    keywords: [
      "semaglutide San Antonio",
      "GLP-1 weight loss San Antonio",
      "tirzepatide San Antonio",
      "medical weight loss at home San Antonio",
      "weight loss injections San Antonio",
    ],
  },
  {
    slug: "sclerotherapy",
    icon: "wand",
    name: "Sclerotherapy (Spider Veins)",
    cardSummary:
      "In-home spider vein treatment — a quick, minimally invasive injection performed by a licensed provider.",
    isProcedure: true,
    metaTitle: "Sclerotherapy & Spider Vein Treatment in San Antonio | Us To You Mobile Health",
    metaDescription:
      "At-home sclerotherapy for spider veins in San Antonio. A licensed provider performs this quick, minimally invasive spider vein treatment in the comfort of your home.",
    h1: "Sclerotherapy for Spider Veins in San Antonio",
    summary:
      "Us To You Mobile Health provides at-home sclerotherapy in San Antonio — a quick, minimally invasive spider vein treatment in which a licensed provider injects a solution that collapses and fades unwanted spider veins.",
    definition:
      "Sclerotherapy is a minimally invasive treatment for spider veins. A licensed provider injects a small amount of a sclerosing solution into the targeted veins, causing them to collapse and gradually fade over several weeks. It's a quick in-office–style procedure that we bring to your home.",
    treats: [
      "Spider veins on the legs",
      "Small reticular (feeder) veins",
      "Cosmetic vein concerns",
    ],
    included: [
      "Consultation & suitability assessment",
      "Targeted sclerotherapy injections by a licensed provider",
      "Aftercare instructions for best results",
      "Guidance on number of sessions you may need",
    ],
    howItWorks: [
      { title: "Assessment", body: "A provider reviews your veins and confirms sclerotherapy is appropriate for you." },
      { title: "Treatment at home", body: "Targeted injections collapse the spider veins. Most sessions take 30–45 minutes." },
      { title: "Fade & follow-up", body: "Treated veins fade over the following weeks. We advise on aftercare and any additional sessions." },
    ],
    whoFor: [
      "Adults bothered by visible spider veins",
      "People who prefer a private, at-home setting",
      "Those wanting a quick, minimally invasive option",
    ],
    pricing: [
      { label: "Sclerotherapy session", price: "TODO: confirm per-session price" },
      { label: "Consultation", price: "TODO: confirm consult price" },
    ],
    trust: [
      "Performed by a licensed provider",
      "Strict aseptic technique",
      "Private, comfortable in-home setting",
      "Transparent per-session pricing",
    ],
    related: ["iv-therapy", "weight-loss", "sick-visits"],
    faq: [
      {
        q: "Can sclerotherapy really be done at home?",
        a: "Yes. Sclerotherapy is a quick, minimally invasive procedure that a licensed provider can perform in your home using sterile technique. Most sessions take 30–45 minutes, and you can return to light activity the same day.",
      },
      {
        q: "How many sclerotherapy sessions will I need?",
        a: "It depends on the number and size of the veins. Many people see noticeable fading after one to a few sessions. Your provider gives you a personalized estimate at your assessment.",
      },
      {
        q: "Is spider vein treatment painful?",
        a: "Most people feel only a small pinch or mild stinging during the injections. The procedure is well tolerated and requires no anesthesia or downtime beyond avoiding strenuous activity briefly.",
      },
    ],
    keywords: [
      "spider vein treatment San Antonio",
      "sclerotherapy San Antonio",
      "at-home spider vein treatment",
    ],
  },
  {
    slug: "sports-physicals",
    icon: "clipboard",
    name: "Sports & School Physicals",
    cardSummary:
      "Fast, board-certified sports and school physicals done at home — no clinic wait, paperwork completed on the spot.",
    metaTitle: "At-Home Sports & School Physicals in San Antonio | Us To You Mobile Health",
    metaDescription:
      "Fast at-home sports and school physicals in San Antonio. A board-certified FNP-BC completes UIL and school forms during a convenient home visit — evenings and weekends.",
    h1: "Sports & School Physicals at Home in San Antonio",
    summary:
      "Us To You Mobile Health performs sports and school physicals at your San Antonio home — a board-certified nurse practitioner completes the exam and signs the required forms during a quick, convenient visit.",
    definition:
      "A sports or school physical (pre-participation exam) confirms a student is healthy enough for athletics and school activities. A board-certified provider checks vitals, heart and lung function, vision, and medical history, then completes and signs the required forms.",
    treats: [
      "UIL / sports pre-participation exams",
      "Annual school physicals",
      "Camp and activity clearance forms",
      "Well-check style health screening",
    ],
    included: [
      "Full pre-participation exam by an FNP-BC",
      "Vitals, heart, lung, and vision screening",
      "Medical history review",
      "Required forms completed and signed on the spot",
    ],
    howItWorks: [
      { title: "Book a window", body: "Schedule a visit that fits around school and practice — evenings and Saturdays available." },
      { title: "Exam at home", body: "The provider performs the full physical and reviews your child's history at your kitchen table." },
      { title: "Forms signed", body: "We complete and sign the UIL or school forms right away so you're cleared to participate." },
    ],
    whoFor: [
      "Student athletes needing UIL clearance",
      "Families juggling school and practice schedules",
      "Parents who want to skip the clinic line at season start",
    ],
    pricing: [{ label: "Sports / school physical", price: "TODO: confirm physical price", note: "Forms completed on the spot" }],
    trust: [
      "Performed by a board-certified FNP-BC",
      "Forms signed during the visit — no second trip",
      "Flexible evening and weekend windows",
      "Transparent flat pricing",
    ],
    related: ["pediatric-family-care", "sick-visits", "iv-therapy"],
    faq: [
      {
        q: "Can you do a sports physical at my house in San Antonio?",
        a: "Yes. A board-certified nurse practitioner performs the full pre-participation exam at your home and completes the required UIL or school forms on the spot — no clinic waiting room and no second trip.",
      },
      {
        q: "Do you complete and sign the UIL / school forms?",
        a: "We do. Have the school's form ready and the provider completes and signs it during the visit, so your student is cleared to participate right away.",
      },
      {
        q: "How long does an at-home physical take?",
        a: "Most sports and school physicals take about 20–30 minutes, including vitals, the exam, history review, and paperwork.",
      },
    ],
    keywords: [
      "sports physical San Antonio",
      "school physical at home San Antonio",
      "at-home physical San Antonio",
    ],
  },
  {
    slug: "pediatric-family-care",
    icon: "heart",
    name: "Pediatric & Family Care",
    cardSummary:
      "Board-certified family and pediatric care for the whole household — gentle, unhurried, and at home.",
    metaTitle: "Pediatric & Family House Calls in San Antonio | Us To You Mobile Health",
    metaDescription:
      "Board-certified pediatric and family care at home in San Antonio. A family nurse practitioner (FNP-BC) treats children and adults with gentle, unhurried house-call visits.",
    h1: "Pediatric & Family Care at Home in San Antonio",
    summary:
      "Us To You Mobile Health brings board-certified pediatric and family care to your San Antonio home — a family nurse practitioner (FNP-BC) treats children and adults with unhurried, in-person visits and coordinates with your existing primary care provider.",
    definition:
      "Pediatric and family care covers everyday medical needs for children and adults — acute illnesses, minor injuries, and ongoing health concerns. Delivered at home by a board-certified family nurse practitioner, it's care that fits your family's schedule and comfort.",
    treats: [
      "Childhood illnesses (fevers, ear infections, sore throats)",
      "Common adult illnesses",
      "Minor injuries and rashes",
      "Chronic condition support & monitoring",
      "Health questions and guidance for the whole family",
    ],
    included: [
      "In-person exam by a board-certified FNP-BC",
      "Care for children and adults in one visit",
      "Prescriptions sent to your pharmacy as needed",
      "Coordination with your primary care provider",
      "Unhurried time to ask questions",
    ],
    howItWorks: [
      { title: "Tell us what's going on", body: "Book online or call. Describe who needs to be seen and what's happening." },
      { title: "Family visit at home", body: "The provider sees children and adults together in a calm, familiar setting." },
      { title: "Plan & coordinate", body: "You leave with a clear plan, any needed prescriptions, and coordination with your PCP." },
    ],
    whoFor: [
      "Families who want one provider for the whole household",
      "Parents of young children who dread the clinic waiting room",
      "Adults managing ongoing health concerns",
      "Anyone who values continuity and unhurried visits",
    ],
    pricing: [{ label: "Family / pediatric visit", price: "TODO: confirm visit price", note: "Per-visit flat fee" }],
    trust: [
      "Board-certified in family AND pediatric care",
      "Continuity of care — coordinates with your PCP",
      "Gentle, unhurried, child-friendly visits",
      "Transparent flat pricing, FSA/HSA-friendly",
    ],
    related: ["sick-visits", "sports-physicals", "iv-therapy"],
    faq: [
      {
        q: "Can you treat my child at home?",
        a: "Yes. Our lead provider is a board-certified family nurse practitioner (FNP-BC) with family and pediatric training, so children and adults can be seen in the same in-home visit — gentle, unhurried, and without a waiting room.",
      },
      {
        q: "Do you coordinate with our regular pediatrician or PCP?",
        a: "We do. Continuity of care matters to us — with your permission we share visit notes and coordinate with your existing primary care provider so nothing falls through the cracks.",
      },
      {
        q: "What ages do you see?",
        a: "We care for children and adults. For specific age or condition questions, call (210) 420-0210 and we'll confirm whether an at-home visit is the right fit.",
      },
    ],
    keywords: [
      "pediatric care San Antonio",
      "family house call San Antonio",
      "pediatric house call San Antonio",
    ],
  },
];

export const SERVICE_SLUGS = SERVICES.map((s) => s.slug);

export function getService(slug: string): Service | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

/** Conditions treated — powers the animated "what we treat" marquee. */
export const CONDITIONS_TREATED = [
  "Flu",
  "COVID-19",
  "Strep throat",
  "RSV",
  "Sinus infections",
  "UTIs",
  "Ear infections",
  "Bronchitis",
  "Dehydration",
  "Allergic reactions",
  "Minor injuries",
  "Sprains & strains",
  "Nausea & vomiting",
  "Rashes",
  "Fevers",
  "Sore throat",
];
