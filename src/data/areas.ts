/**
 * Programmatic local area pages: /areas/[slug].
 *
 * Each entry is genuinely localized (landmarks, character, who lives there) so
 * the pages aren't spun duplicates. Copy stays factual and avoids inventing
 * relationships the client hasn't confirmed.
 */

export type Area = {
  slug: string;
  /** Display name without state. */
  name: string;
  /** "Stone Oak" → used in headings; some areas are neighborhoods, some cities. */
  kind: "neighborhood" | "city" | "suburb";
  /** Drive context / where it sits relative to San Antonio. */
  locale: string;
  /** 2–3 sentence localized intro (unique per area). */
  intro: string;
  /** A localized "why house calls here" paragraph. */
  body: string;
  /** Notable local landmarks / context for natural mentions. */
  landmarks: string[];
};

export const AREAS: Area[] = [
  {
    slug: "stone-oak",
    name: "Stone Oak",
    kind: "neighborhood",
    locale: "far North Central San Antonio, north of Loop 1604",
    intro:
      "Stone Oak is one of San Antonio's busiest North Side communities, full of growing families, professionals, and active retirees. When traffic on 281 and 1604 makes an urgent care run feel impossible, we bring the visit to you.",
    body:
      "For Stone Oak households, an at-home sick visit means no loading a feverish child into the car or fighting evening congestion near The Rim and La Cantera. A board-certified FNP-BC arrives at your door for flu, strep, UTIs, IV hydration, weight-loss follow-ups, and sports physicals — with evening hours until 10 PM that fit around work and school.",
    landmarks: ["Loop 1604", "Highway 281", "The Rim", "Stone Oak Parkway"],
  },
  {
    slug: "alamo-heights",
    name: "Alamo Heights",
    kind: "city",
    locale: "an established community just north of downtown San Antonio",
    intro:
      "Alamo Heights blends historic charm with easy access to the heart of the city. Residents here value personal, unhurried care — exactly what an in-home visit is built to deliver.",
    body:
      "Whether you're near Broadway, the shops at Alamo Quarry Market, or a quiet street off Olmos Park, we bring board-certified care to your home. Sick visits, IV therapy, sclerotherapy, and family care happen on your schedule, without the waiting room — and we coordinate with your existing physician for true continuity.",
    landmarks: ["Broadway", "Alamo Quarry Market", "Olmos Park", "Brackenridge Park"],
  },
  {
    slug: "helotes",
    name: "Helotes",
    kind: "city",
    locale: "the Hill Country edge of northwest San Antonio",
    intro:
      "Helotes sits where the city meets the Hill Country, with spread-out neighborhoods that can make a clinic trip a real drive. House calls erase that distance entirely.",
    body:
      "Instead of driving down Bandera Road for an urgent care visit, Helotes families can have a board-certified provider come to them — for sick visits, IV hydration, weight-loss programs, and at-home sports physicals before the season starts. Evening and weekend windows keep care convenient.",
    landmarks: ["Bandera Road", "Old Town Helotes", "Government Canyon"],
  },
  {
    slug: "boerne",
    name: "Boerne",
    kind: "city",
    locale: "the Hill Country northwest of San Antonio, in Kendall County",
    intro:
      "Boerne's small-town feel and Hill Country setting are part of its appeal — but they also mean the nearest urgent care can be a haul. We bring board-certified care to your front door instead.",
    body:
      "From the Hill Country Mile to the neighborhoods around Cibolo Creek, Boerne residents can skip the drive into the city for routine illnesses and treatments. Sick visits, IV therapy, medical weight loss, and family care come to your home, with transparent pricing and no surprise facility fees.",
    landmarks: ["Hill Country Mile", "Cibolo Creek", "Boerne Lake", "Main Street"],
  },
  {
    slug: "schertz",
    name: "Schertz",
    kind: "city",
    locale: "northeast of San Antonio along the I-35 corridor",
    intro:
      "Schertz is a fast-growing community of commuters and military families near Randolph AFB. Busy schedules and long workdays make after-hours, at-home care especially valuable here.",
    body:
      "When the workday runs late or a child spikes a fever at bedtime, a board-certified provider can come to your Schertz home — evenings until 10 PM. We handle sick visits, IV hydration, weight-loss follow-ups, and sports physicals so you don't have to choose between care and your schedule.",
    landmarks: ["I-35", "Randolph AFB", "FM 3009", "The Forum"],
  },
  {
    slug: "cibolo",
    name: "Cibolo",
    kind: "city",
    locale: "a growing suburb northeast of San Antonio in Guadalupe County",
    intro:
      "Cibolo has grown quickly into a community of young families and professionals. With limited late-evening clinic options nearby, in-home care fills a real gap.",
    body:
      "Rather than driving to Schertz or San Antonio for urgent care, Cibolo families can have a board-certified FNP-BC visit their home for flu, strep, UTIs, IV hydration, and pediatric care. Evening and weekend availability means care fits around school, sports, and work.",
    landmarks: ["FM 1103", "Cibolo Creek", "Green Valley"],
  },
  {
    slug: "new-braunfels",
    name: "New Braunfels",
    kind: "city",
    locale: "between San Antonio and Austin along I-35, in Comal County",
    intro:
      "New Braunfels pairs German heritage and riverfront recreation with rapid growth. Whether you're near the Comal or out toward the lake, house calls keep care close to home.",
    body:
      "For New Braunfels residents, an at-home visit means treating illness, dehydration, or a weight-loss check-in without driving into the city or waiting in a crowded clinic. A board-certified provider brings sick visits, IV therapy, and family care to your door, with clear flat pricing.",
    landmarks: ["Comal River", "Guadalupe River", "Gruene", "Canyon Lake"],
  },
  {
    slug: "converse",
    name: "Converse",
    kind: "city",
    locale: "northeast San Antonio near Loop 1604 and I-10",
    intro:
      "Converse is a tight-knit, growing community on San Antonio's northeast side, home to many military and working families. Convenient, after-hours care matters here.",
    body:
      "When getting to a clinic isn't realistic, a board-certified FNP-BC comes to your Converse home for sick visits, IV hydration, sports physicals, and family care. Evenings until 10 PM and Saturday hours make it easy to be seen on your own time.",
    landmarks: ["Loop 1604", "I-10", "Judson", "Converse City Park"],
  },
  {
    slug: "universal-city",
    name: "Universal City",
    kind: "city",
    locale: "northeast of San Antonio, adjacent to Randolph AFB",
    intro:
      "Universal City sits right beside Randolph AFB and is home to many military families and retirees. Personal, in-home care fits the community's pace and needs.",
    body:
      "Skip the trip down Pat Booker Road for routine care — a board-certified provider can come to your Universal City home for flu, strep, UTIs, IV hydration, and pediatric visits. We coordinate with your existing providers and keep pricing transparent.",
    landmarks: ["Randolph AFB", "Pat Booker Road", "Loop 1604"],
  },
  {
    slug: "live-oak",
    name: "Live Oak",
    kind: "city",
    locale: "northeast San Antonio near Loop 1604 and I-35",
    intro:
      "Live Oak is a convenient, family-friendly community at the crossroads of major northeast-side routes. In-home care saves residents the hassle of a clinic visit after a long day.",
    body:
      "For Live Oak families, a house call means a board-certified FNP-BC handles sick visits, IV hydration, weight-loss programs, and sports physicals at home — with evening and weekend windows that work around school and shift schedules.",
    landmarks: ["Loop 1604", "I-35", "The Forum", "Toepperwein Road"],
  },
];

export const AREA_SLUGS = AREAS.map((a) => a.slug);

export function getArea(slug: string): Area | undefined {
  return AREAS.find((a) => a.slug === slug);
}
