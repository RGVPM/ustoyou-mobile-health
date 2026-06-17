/**
 * Patient testimonials. Only quotes provided/confirmed by the client are used.
 * `rating` powers AggregateRating/Review schema — keep counts honest.
 */

export type Testimonial = {
  quote: string;
  name: string;
  context?: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Marcus was professional, on time, and treated my son right at home. Saved us a 2-hour ER wait.",
    name: "Tom B.",
    context: "San Antonio",
    rating: 5,
  },
  {
    quote:
      "I called at 7 PM with flu symptoms. Someone was at my door within the hour. I'll never go to urgent care again.",
    name: "Suzanne M.",
    context: "San Antonio",
    rating: 5,
  },
];

/**
 * Aggregate rating for schema. Derived from the confirmed reviews above.
 * TODO: replace with the real aggregate from Google/Facebook before launch.
 */
export const AGGREGATE_RATING = {
  ratingValue: 5.0,
  reviewCount: TESTIMONIALS.length,
  bestRating: 5,
};
