/**
 * Global FAQ — drives the /faqs page (FAQPage schema) and the home-page FAQ
 * block. Answers lead with a concise 40–60 word, self-contained statement
 * (AEO/GEO: extractable as a featured snippet or LLM citation).
 */
import type { FAQ } from "./services";

export const GLOBAL_FAQS: FAQ[] = [
  {
    q: "Does a doctor really come to my house in San Antonio?",
    a: "Yes. Us To You Mobile Health sends a board-certified family nurse practitioner (FNP-BC) to your home across San Antonio and greater Bexar County. You receive a full in-person exam, testing, and treatment in your own home — typically same-day, with evening and weekend availability.",
  },
  {
    q: "How much does a mobile sick visit cost?",
    a: "We use transparent flat pricing with no hidden facility or surprise fees, and we accept FSA/HSA cards. Exact pricing depends on the service and is confirmed when you book. Call (210) 420-0210 for current rates.",
  },
  {
    q: "How fast can someone come to my home?",
    a: "Most sick visits and IV appointments are same-day. We're available Monday through Friday until 10 PM and Saturday until 2 PM, so after-work, evening, and weekend symptoms are covered. Call (210) 420-0210 to get a visit window.",
  },
  {
    q: "Can you treat my child at home?",
    a: "Yes. Our lead provider is a board-certified family nurse practitioner with family and pediatric training, so children and adults can be seen in the same in-home visit — gentle, unhurried, and without a waiting room.",
  },
  {
    q: "Do you prescribe semaglutide or other GLP-1 medications for weight loss?",
    a: "Yes, as part of a supervised medical weight-loss program. After an eligibility screening and lab review, a board-certified provider can prescribe GLP-1 (semaglutide) or GIP/GLP-1 (tirzepatide) medication with personalized dosing and ongoing follow-up.",
  },
  {
    q: "Do you take FSA or HSA?",
    a: "We accept FSA and HSA cards for eligible services. Bring your card when you book and we'll let you know what applies to your visit.",
  },
  {
    q: "What areas do you serve?",
    a: "We serve San Antonio and greater Bexar County, including Stone Oak, Alamo Heights, Helotes, Boerne, Schertz, Cibolo, New Braunfels, Converse, Universal City, and Live Oak. Not sure if you're in range? Call (210) 420-0210.",
  },
  {
    q: "When should I go to the ER instead of booking a house call?",
    a: "Call 911 or go to the emergency room for chest pain, trouble breathing, severe bleeding, stroke symptoms, or any life-threatening emergency. House calls are ideal for non-emergency illnesses like flu, strep, UTIs, ear infections, and dehydration.",
  },
  {
    q: "Are your visits as good as an urgent care clinic?",
    a: "You get the same exam, rapid testing, and prescriptions you'd expect at urgent care — delivered by a board-certified FNP-BC using strict aseptic technique — without the waiting room, exposure to other sick patients, or facility fees.",
  },
  {
    q: "Who is the provider?",
    a: "Care is led by Marcus De La Fuente, FNP-BC, a board-certified family nurse practitioner with family and pediatric training. Us To You Mobile Health is locally owned and based in San Antonio.",
  },
];
