import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { CLIENT_REVIEWS } from '../data/catalog';

export default function Reviews() {
  const [selectedId, setSelectedId] = useState<string>(CLIENT_REVIEWS[0].id);

  return (
    <section id="reviews" className="py-20 px-4 sm:px-8 bg-studio border-t border-hairline">
      <div className="max-w-[1280px] mx-auto">
        <div className="text-center mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-gold mb-2">
            Client Impressions
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-primary">
            Trusted Across Continents
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {CLIENT_REVIEWS.map((review, index) => {
            const isSelected = selectedId === review.id;
            return (
              <motion.button
                key={review.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedId(review.id)}
                className={`p-6 rounded-xl border text-left flex flex-col justify-between transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-surface border-current shadow-sm'
                    : 'bg-surface/75 border-hairline hover:border-current/40'
                }`}
              >
                <div>
                  <div className="flex items-center gap-1 text-gold mb-4" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: review.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-primary leading-relaxed">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-hairline">
                  <p className="font-semibold text-sm text-primary">{review.name}</p>
                  <p className="text-xs text-muted mt-0.5">
                    {review.role} · {review.location}
                  </p>
                  <p className="text-[11px] font-medium text-gold mt-1">{review.collection}</p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
