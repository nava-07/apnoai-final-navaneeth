import React from 'react';
import { Star } from 'lucide-react';
import { DEMO_REVIEWS } from '../data/businessConfig.js';

export default function ReviewsSection() {
  return (
    <section
      aria-labelledby="reviews-heading"
      className="py-20 sm:py-24 bg-espresso-950 text-cream-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <p className="text-xs uppercase tracking-[0.24em] text-cream-300 font-medium mb-2.5">
              Guest Notes
            </p>
            <h2
              id="reviews-heading"
              className="font-serif text-4xl sm:text-5xl font-semibold text-cream-50 leading-tight"
            >
              Kind words from the table
            </h2>
          </div>
          <p className="text-xs text-cream-200/75 max-w-xs leading-relaxed">
            Sample reviews displayed for demonstration purposes until verified customer reviews are
            added.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {DEMO_REVIEWS.map((review) => (
            <figure
              key={review.id}
              className="border-t border-cream-200/20 pt-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-cream-300 mb-4" aria-label={`${review.rating} out of 5 stars`}>
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <blockquote className="font-serif text-2xl leading-snug text-cream-50/95">
                  &ldquo;{review.quote}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center justify-between gap-2 text-xs">
                <span className="font-medium text-cream-100">{review.name}</span>
                <span className="text-cream-300/70 uppercase tracking-[0.16em]">
                  {review.label}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
