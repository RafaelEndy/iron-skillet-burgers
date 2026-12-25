import { motion } from 'motion/react';
import { Heart } from 'lucide-react';
import {
  CATEGORY_LABELS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  UI_COPY,
  type Language,
  type MenuCategory,
  type MenuItem,
} from '../data/menuData';
import { MenuCard } from './MenuCard';

interface MenuSectionProps {
  language: Language;
  activeCategory: MenuCategory;
  onCategoryChange: (cat: MenuCategory) => void;
  selectedVariants: Record<string, string>;
  onSelectVariant: (itemId: string, variant: string) => void;
  selectedSizes: Record<string, string>;
  onSelectSize: (itemId: string, sizeId: string) => void;
  favoriteIds: string[];
  onToggleFavorite: (itemId: string) => void;
  onSelectItem: (item: MenuItem) => void;
}

export function MenuSection({
  language,
  activeCategory,
  onCategoryChange,
  selectedVariants,
  onSelectVariant,
  selectedSizes,
  onSelectSize,
  favoriteIds,
  onToggleFavorite,
  onSelectItem,
}: MenuSectionProps) {
  const copy = UI_COPY[language];
  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : activeCategory === 'Favorites'
      ? MENU_ITEMS.filter((item) => favoriteIds.includes(item.id))
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="bg-[#F7F5F0] text-neutral-950">
      {/* Sticky Category Filter Bar (locks right under 56px Navbar; total <= 104px on mobile) */}
      <div className="sticky top-14 z-30 bg-[#F7F5F0]/95 backdrop-blur-md border-b border-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div
            role="tablist"
            aria-label={language === 'es' ? 'Categorías del Menú' : 'Menu Categories'}
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const isFavoritesTab = category === 'Favorites';
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => onCategoryChange(category)}
                  className={`relative px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 min-h-[40px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B] ${
                    isActive
                      ? 'text-[#0B0B0B]'
                      : 'text-neutral-600 hover:text-neutral-950'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeMenuCategory"
                      transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                      className="absolute inset-0 bg-[#F5B81D] rounded-lg"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {isFavoritesTab && (
                      <Heart
                        className={`w-3.5 h-3.5 shrink-0 ${
                          favoriteIds.length > 0 ? 'fill-current' : ''
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{CATEGORY_LABELS[category][language]}</span>
                    {isFavoritesTab && favoriteIds.length > 0 && (
                      <span
                        className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold tabular-nums leading-none ${
                          isActive
                            ? 'bg-[#0B0B0B] text-[#F5B81D]'
                            : 'bg-black/10 text-neutral-800'
                        }`}
                      >
                        {favoriteIds.length}
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Header & Product Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-amber-700">
              {copy.menuKicker}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-neutral-950 mt-1">
              {activeCategory === 'All'
                ? copy.menuFullTitle
                : CATEGORY_LABELS[activeCategory][language]}
            </h2>
          </div>
          <p className="text-sm text-neutral-600">
            {copy.menuHintPrefix}{' '}
            <span className="font-semibold text-neutral-950">+</span>{' '}
            {copy.menuHintSuffix}
          </p>
        </div>

        {activeCategory === 'Favorites' && filteredItems.length === 0 ? (
          <div className="bg-white border border-black/10 rounded-2xl px-6 py-14 text-center max-w-lg mx-auto shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
            <div className="w-14 h-14 mx-auto rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-neutral-400 mb-4">
              <Heart className="w-7 h-7" aria-hidden="true" />
            </div>
            <h3 className="font-display text-2xl font-bold uppercase tracking-tight text-[#0B0B0B]">
              {copy.favoritesEmptyTitle}
            </h3>
            <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
              {copy.favoritesEmptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => onCategoryChange('All')}
              className="mt-5 inline-flex items-center justify-center bg-[#F5B81D] hover:bg-[#eab015] active:scale-[0.99] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B]"
            >
              {copy.favoritesBrowseAll}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {filteredItems.map((item, idx) => (
              <MenuCard
                key={item.id}
                item={item}
                language={language}
                selectedVariant={selectedVariants[item.id] ?? item.variants?.[0]}
                onSelectVariant={(variant) => onSelectVariant(item.id, variant)}
                selectedSizeId={
                  selectedSizes[item.id] ?? item.defaultSizeId ?? item.sizes?.[0]?.id
                }
                onSelectSize={(sizeId) => onSelectSize(item.id, sizeId)}
                isFavorite={favoriteIds.includes(item.id)}
                onToggleFavorite={() => onToggleFavorite(item.id)}
                index={idx}
                onSelect={onSelectItem}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
