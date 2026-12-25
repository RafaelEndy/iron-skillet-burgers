import { useState } from 'react';
import { motion } from 'motion/react';
import { MapPin, Star, UtensilsCrossed } from 'lucide-react';
import { RESTAURANT_INFO, UI_COPY, type Language } from '../data/menuData';

interface HeroProps {
  language: Language;
}

export function Hero({ language }: HeroProps) {
  const [imgError, setImgError] = useState(false);
  const copy = UI_COPY[language];

  return (
    <section
      id="top"
      className="relative bg-[#0B0B0B] text-white overflow-hidden"
    >
      {/* Subtle warm radial glow behind burger */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 w-[560px] h-[560px] rounded-full bg-[#F5B81D]/10 blur-[130px]"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-12 sm:pt-12 sm:pb-16 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 space-y-5"
          >
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F5B81D]">
              {RESTAURANT_INFO.shortCity} <span aria-hidden="true">·</span> {RESTAURANT_INFO.neighborhood}
            </p>

            <h1 className="font-display font-bold uppercase text-[clamp(2.85rem,6vw,4.75rem)] leading-[0.94] tracking-tight text-white [text-wrap:balance]">
              {copy.heroHeadlineLead}{' '}
              <span className="text-[#F5B81D]">{copy.heroHeadlineAccent}</span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-300 max-w-xl leading-relaxed">
              {copy.heroSubtitle}
            </p>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#menu"
                className="inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] active:scale-[0.98] text-[#0B0B0B] font-display text-base font-bold uppercase tracking-wider px-6 py-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <UtensilsCrossed className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{copy.heroBrowse}</span>
              </a>

              <a
                href={RESTAURANT_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-white/25 bg-white/5 hover:bg-white/10 hover:border-[#F5B81D]/60 text-white font-display text-base font-bold uppercase tracking-wider px-6 py-3 rounded-lg transition-all whitespace-nowrap min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5B81D]"
              >
                <MapPin className="w-4 h-4 text-[#F5B81D] shrink-0" aria-hidden="true" />
                <span>{copy.heroDirections}</span>
              </a>
            </div>

            {/* Google Rating Row (Zero-pill clean editorial proof) */}
            <div className="pt-2 flex flex-wrap items-center gap-2.5 text-sm text-neutral-200 tabular-nums">
              <div className="flex items-center gap-1" aria-label="4.9 out of 5 stars">
                {[0, 1, 2, 3, 4].map((idx) => (
                  <Star
                    key={idx}
                    className="w-4 h-4 fill-[#F5B81D] text-[#F5B81D]"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-semibold text-white">{RESTAURANT_INFO.rating}</span>
              <span className="text-neutral-500" aria-hidden="true">•</span>
              <span className="text-neutral-300">{copy.heroReviews}</span>
            </div>
          </motion.div>

          {/* Right Hero Photography */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 relative"
          >
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden bg-[#161616] border border-white/10">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_iron_burger_1795932701531.jpg"
                  alt="Double Angus smash burger with melted American cheese, crispy bacon, and hand-cut fries"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1B1B1B] to-[#0B0B0B] p-6 text-center">
                  <span className="font-display text-2xl uppercase text-[#F5B81D]">
                    Iron Skillet Double Smash
                  </span>
                  <span className="text-sm text-neutral-400 mt-1">
                    100% Fresh Angus Beef · Austin, TX
                  </span>
                </div>
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/55 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Fresh Beef Seal Badge matching reference */}
            <div
              className="hidden sm:flex absolute -bottom-4 right-4 sm:right-6 w-24 h-24 rounded-full bg-[#0B0B0B] border-2 border-[#F5B81D] shadow-xl flex-col items-center justify-center text-center p-2 rotate-[-6deg]"
              aria-hidden="true"
            >
              <span className="font-display text-xs font-bold uppercase tracking-wider text-[#F5B81D] leading-none">
                100%
              </span>
              <span className="font-display text-sm font-bold uppercase tracking-tight text-white leading-tight mt-0.5">
                {language === 'es' ? 'CARNE FRESCA' : 'FRESH BEEF'}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-widest text-neutral-400 mt-0.5">
                {language === 'es' ? 'NUNCA CONGELADA' : 'NEVER FROZEN'}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
