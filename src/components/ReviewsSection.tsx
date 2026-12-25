import { motion } from 'motion/react';
import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS, UI_COPY, type Language } from '../data/menuData';

export function ReviewsSection({ language }: { language: Language }) {
  const copy = UI_COPY[language];

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-[#FAF9F6] text-neutral-950 py-14 sm:py-20 border-t border-black/8"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Summary Rating */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-700 mb-1.5">
              {copy.reviewsKicker}
            </p>
            <h2
              id="reviews-heading"
              className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-tight leading-none text-[#0B0B0B]"
            >
              {copy.reviewsTitle}
            </h2>
          </div>

          <div className="inline-flex items-center gap-3 self-start sm:self-auto bg-[#0B0B0B] text-white px-4 py-2.5 rounded-xl border border-black/10 shadow-xs">
            <div className="flex items-center gap-0.5 text-[#F5B81D]" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-[#F5B81D]" />
              ))}
            </div>
            <div className="flex items-baseline gap-1.5 text-sm leading-none">
              <span className="font-display text-lg font-bold text-[#F5B81D] tabular-nums">
                4.9
              </span>
              <span className="text-neutral-500" aria-hidden="true">
                ·
              </span>
              <span className="font-semibold text-neutral-200 whitespace-nowrap">
                {copy.reviewsSummaryCount}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {CUSTOMER_REVIEWS.map((review, index) => (
            <motion.article
              key={review.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.28,
                delay: index * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="bg-white rounded-xl border border-black/8 p-5 sm:p-6 shadow-[0_2px_10px_rgba(0,0,0,0.03)] flex flex-col justify-between gap-4"
            >
              <div className="space-y-3">
                <div
                  className="flex items-center gap-0.5 text-[#F5B81D]"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-[#F5B81D]" aria-hidden="true" />
                  ))}
                </div>
                <p className="text-sm sm:text-[15px] text-neutral-700 leading-relaxed">
                  “{review.quote[language]}”
                </p>
              </div>

              <footer className="pt-3 border-t border-black/8">
                <p className="font-display text-base font-bold uppercase tracking-tight text-[#0B0B0B] leading-tight">
                  {review.name}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5">{review.meta[language]}</p>
              </footer>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
