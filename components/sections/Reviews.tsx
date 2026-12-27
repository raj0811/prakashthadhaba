import Image from "next/image";
import { Star } from "lucide-react";
import { reviews, sampleReviews, showSamples } from "@/data/reviews";
import { restaurant } from "@/data/restaurant";

const people = [
  { file: "guest-lassi", alt: "A woman smiling over a thali and a drink" },
  { file: "pair-dinner", alt: "Two friends eating from copper serving bowls" },
  { file: "table-naan", alt: "A table laid with naan, rice and curries" },
  { file: "friends-dinner", alt: "Friends sharing dinner at a long table" },
];

export function Reviews() {
  const sample = !reviews.length && showSamples;
  const list = sample ? sampleReviews : reviews;
  return (
    <section className="reviews" aria-labelledby="reviews-title">
      <div className="wrap">
        <h2 id="reviews-title" data-wipe>Full plates,<br /><em>happy people.</em></h2>
      </div>
      <ul className="people" data-drift tabIndex={0} aria-label="Photos of people dining">
        {people.map((p) => (
          <li key={p.file}>
            <Image src={`/people/${p.file}.jpg`} alt={p.alt} fill sizes="(max-width: 700px) 70vw, 25vw" />
          </li>
        ))}
      </ul>
      <div className="wrap">
        <p className="fine">Stock photographs for design purposes. These are not our guests.</p>
        {sample && <p className="sample-note">The reviews below are sample text, not from real customers.</p>}
        {list.length > 0 && (
          <ul className="slips" data-deal>
            {list.map((r) => (
              <li key={r.name}>
                {sample && <span className="stamp">Sample</span>}
                <span className="stars" role="img" aria-label={`${r.stars} out of 5 stars`}>
                  {Array.from({ length: r.stars }, (_, i) => <Star key={i} size={16} fill="currentColor" aria-hidden />)}
                </span>
                <blockquote>{r.quote}</blockquote>
                <p><strong>{r.name}</strong><br />{r.context}</p>
              </li>
            ))}
          </ul>
        )}
        <a className="text-link" href={restaurant.mapsUrl} target="_blank" rel="noopener noreferrer">Read guest reviews on Google Maps</a>
      </div>
    </section>
  );
}
