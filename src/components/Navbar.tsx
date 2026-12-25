import { motion, useScroll, useSpring } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { RESTAURANT_INFO, UI_COPY, type Language } from '../data/menuData';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  cartCount: number;
  cartSubtotal: number;
  onOpenCart: () => void;
}

export function Navbar({
  language,
  onLanguageChange,
  cartCount,
  cartSubtotal,
  onOpenCart,
}: NavbarProps) {
  const copy = UI_COPY[language];
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 320,
    damping: 36,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 h-14 bg-[#0B0B0B]/95 backdrop-blur-md border-b border-white/10">
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[3px] origin-left bg-[#F5B81D]"
      />
      <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2 text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F5B81D] rounded"
          aria-label={RESTAURANT_INFO.name}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="shrink-0 sm:w-7 sm:h-7"
            aria-hidden="true"
          >
            <path
              d="M6 12C6 8.13401 10.4772 5 16 5C21.5228 5 26 8.13401 26 12H6Z"
              fill="#F5B81D"
            />
            <rect x="4.5" y="14.2" width="23" height="3.6" rx="1.8" fill="#FFFFFF" />
            <path
              d="M5.5 19.5H26.5L24.5 22.5H7.5L5.5 19.5Z"
              fill="#F5B81D"
            />
            <path
              d="M6 24.5C6 25.8807 7.11929 27 8.5 27H23.5C24.8807 27 26 25.8807 26 24.5H6Z"
              fill="#F5B81D"
            />
          </svg>
          <span className="font-display text-[15px] sm:text-xl font-bold uppercase tracking-wide leading-none whitespace-nowrap">
            IRON SKILLET <span className="text-[#F5B81D]">BURGERS</span>
          </span>
        </a>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          <a
            href="#menu"
            className="hover:text-[#F5B81D] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B81D]"
          >
            {copy.navMenu}
          </a>
          <a
            href="#combos"
            className="hover:text-[#F5B81D] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B81D]"
          >
            {copy.navCombos}
          </a>
          <a
            href="#location"
            className="hover:text-[#F5B81D] transition-colors whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#F5B81D]"
          >
            {copy.navLocation}
          </a>
        </nav>

        {/* Zone 3: Language Toggle + Primary Action CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-lg bg-white/10 p-0.5 border border-white/15 shrink-0"
          >
            <button
              type="button"
              onClick={() => onLanguageChange('en')}
              aria-pressed={language === 'en'}
              className={`px-2 py-1.5 rounded-md text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap min-h-[34px] focus-visible:outline-2 focus-visible:outline-white ${
                language === 'en'
                  ? 'bg-[#F5B81D] text-[#0B0B0B]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onLanguageChange('es')}
              aria-pressed={language === 'es'}
              className={`px-2 py-1.5 rounded-md text-[11px] sm:text-xs font-bold uppercase tracking-wider transition-colors whitespace-nowrap min-h-[34px] focus-visible:outline-2 focus-visible:outline-white ${
                language === 'es'
                  ? 'bg-[#F5B81D] text-[#0B0B0B]'
                  : 'text-neutral-300 hover:text-white'
              }`}
            >
              ES
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${copy.cartButtonLabel} (${cartCount})`}
            className={`inline-flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 min-h-[38px] sm:min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              cartCount > 0
                ? 'bg-[#F5B81D] text-[#0B0B0B] border-[#F5B81D] hover:bg-[#eab015]'
                : 'bg-white/10 text-white border-white/15 hover:border-[#F5B81D]/60 hover:text-[#F5B81D]'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="tabular-nums font-display text-sm sm:text-base leading-none">
              {cartCount}
            </span>
            {cartCount > 0 && (
              <span className="hidden sm:inline tabular-nums text-xs font-bold border-l border-black/20 pl-1.5">
                ${cartSubtotal.toFixed(2)}
              </span>
            )}
          </button>

          <a
            href="#menu"
            className="hidden sm:inline-flex items-center justify-center bg-white/10 hover:bg-[#F5B81D] hover:text-[#0B0B0B] text-white border border-white/15 font-display text-sm sm:text-base font-bold uppercase tracking-wider px-3.5 py-2 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {copy.navCta}
          </a>
        </div>
      </div>
    </header>
  );
}
