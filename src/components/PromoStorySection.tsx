import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { RESTAURANT_INFO, UI_COPY, type Language } from '../data/menuData';

interface PromoStorySectionProps {
  language: Language;
  onBrowseCombos: () => void;
}

export function PromoStorySection({ language, onBrowseCombos }: PromoStorySectionProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[language];

  return (
    <section id="combos" className="grid grid-cols-1 lg:grid-cols-2">
      {/* Left Half: Dark "Make It A Meal" Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#0B0B0B] text-white px-6 py-10 sm:px-10 lg:px-12 lg:py-14 flex flex-col sm:flex-row items-center gap-6 sm:gap-8"
      >
        <div className="w-full sm:w-56 aspect-[4/3] rounded-xl overflow-hidden bg-[#181818] border border-white/10 shrink-0">
          {!imgError ? (
            <img
              src="/src/assets/images/card_meal_combo_1795932702885.jpg"
              alt="Smash burger combo with hand-cut fries and fountain drink"
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[#F5B81D] font-display text-xl uppercase">
              +$3.99 Combo
            </div>
          )}
        </div>

        <div className="space-y-3 text-center sm:text-left">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#F5B81D]">
            {copy.promoKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-none text-white">
            {copy.promoLead} <span className="text-[#F5B81D]">{copy.promoAccent}</span>
          </h2>
          <p className="text-sm sm:text-base text-neutral-300">
            {copy.promoDesc}
          </p>
          <div className="font-display text-4xl sm:text-5xl font-bold text-[#F5B81D] tabular-nums leading-none">
            $3.99
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={onBrowseCombos}
              className="inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] text-[#0B0B0B] font-display text-sm sm:text-base font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors min-h-[44px]"
            >
              <span>{copy.promoBtn}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </motion.div>

      {/* Right Half: Mustard Yellow Brand Story Panel */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.32, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
        className="bg-[#F5B81D] text-[#0B0B0B] px-6 py-10 sm:px-10 lg:px-12 lg:py-14 flex flex-col sm:flex-row items-center justify-between gap-8"
      >
        <div className="space-y-3 max-w-md text-center sm:text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-neutral-900">
            {copy.storyKicker}
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight leading-none text-[#0B0B0B]">
            {copy.storyTitle}
          </h2>
          <p className="text-sm sm:text-base text-neutral-900 leading-relaxed">
            {copy.storyBody}
          </p>
          <div className="pt-2">
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#0B0B0B] hover:bg-neutral-800 text-white font-display text-sm sm:text-base font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors min-h-[44px]"
            >
              <span>{copy.storyBtn}</span>
              <ArrowRight className="w-4 h-4 text-[#F5B81D]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Crossed Spatula & Skillet Crest SVG */}
        <div className="shrink-0 flex flex-col items-center text-center" aria-hidden="true">
          <svg
            width="124"
            height="124"
            viewBox="0 0 128 128"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <circle cx="64" cy="64" r="58" stroke="#0B0B0B" strokeWidth="2.5" strokeDasharray="4 4" />
            <path
              d="M42 86L84 44M84 44L72 32L82 22L98 38L88 48L84 44Z"
              stroke="#0B0B0B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M86 86L44 44M44 44L56 32L46 22L30 38L40 48L44 44Z"
              stroke="#0B0B0B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text
              x="64"
              y="107"
              textAnchor="middle"
              fill="#0B0B0B"
              fontFamily="Oswald, sans-serif"
              fontWeight="700"
              fontSize="12"
              letterSpacing="1.5"
            >
              {language === 'es' ? 'INGREDIENTES REALES' : 'REAL INGREDIENTS'}
            </text>
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
