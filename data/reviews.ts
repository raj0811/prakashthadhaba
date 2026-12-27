export type Review = { name: string; context: string; quote: string; stars: 1 | 2 | 3 | 4 | 5 };

/** Real guest reviews go here, used with the guest's permission. */
export const reviews: Review[] = [];

/** Made-up text to show the layout. Never present these as real. */
export const sampleReviews: Review[] = [
  { name: "Sample guest A", context: "Family dinner", quote: "This is where a guest would tell us about the dal makhani and how many naans went with it.", stars: 5 },
  { name: "Sample guest B", context: "Home delivery", quote: "A short note about an order arriving hot, with the butter chicken still the talk of the table.", stars: 4 },
  { name: "Sample guest C", context: "Late night with friends", quote: "A line about kebabs off the tandoor, a round of lassi and staying longer than planned.", stars: 5 },
];

// Off unless explicitly switched on, so a production build never shows invented reviews by accident.
export const showSamples = process.env.NEXT_PUBLIC_SAMPLE_REVIEWS === "1";
