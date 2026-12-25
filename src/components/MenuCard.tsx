import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, Plus, Utensils } from 'lucide-react';
import {
  CATEGORY_LABELS,
  FEATURED_BADGE_LABELS,
  resolveItemImage,
  resolveItemPrice,
  resolveItemSize,
  resolveItemTierLabel,
  type CardGraphicType,
  type Language,
  type MenuItem,
} from '../data/menuData';

interface MenuCardProps {
  item: MenuItem;
  language: Language;
  selectedVariant?: string;
  onSelectVariant?: (variant: string) => void;
  selectedSizeId?: string;
  onSelectSize?: (sizeId: string) => void;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  index: number;
  onSelect: (item: MenuItem) => void;
}

export function CardGraphicArtwork({ type, name }: { type: CardGraphicType; name: string }) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#1A1A1A] via-[#121212] to-[#0A0A0A] flex flex-col items-center justify-center p-5 relative overflow-hidden select-none">
      <div
        aria-hidden="true"
        className="absolute -right-8 -bottom-8 w-36 h-36 rounded-full bg-[#F5B81D]/10 blur-2xl"
      />
      {type === 'shake-vanilla' || type === 'shake-chocolate' ? (
        <svg
          width="76"
          height="92"
          viewBox="0 0 80 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
          aria-hidden="true"
        >
          <path d="M47 6L52 24" stroke="#F5B81D" strokeWidth="4" strokeLinecap="round" />
          <path
            d="M22 30C22 21.1634 30.0589 14 40 14C49.9411 14 58 21.1634 58 30H22Z"
            fill={type === 'shake-vanilla' ? '#FAF3E0' : '#4A2C1D'}
          />
          <path d="M20 30H60L54 84H26L20 30Z" fill="#222222" stroke="#F5B81D" strokeWidth="2.5" />
          <path
            d="M24 44H56L52.5 76H27.5L24 44Z"
            fill={type === 'shake-vanilla' ? '#F3E5AB' : '#5C3422'}
          />
          <circle cx="40" cy="60" r="6" fill="#F5B81D" />
        </svg>
      ) : type === 'soda' ? (
        <svg
          width="72"
          height="90"
          viewBox="0 0 80 96"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
          aria-hidden="true"
        >
          <path d="M44 8L48 28" stroke="#F5B81D" strokeWidth="4" strokeLinecap="round" />
          <rect x="20" y="26" width="40" height="6" rx="2" fill="#F5B81D" />
          <path d="M23 32H57L52 86H28L23 32Z" fill="#181818" stroke="#FFFFFF" strokeWidth="2.2" />
          <rect x="30" y="48" width="20" height="14" rx="2" fill="#F5B81D" />
          <path d="M35 55H45" stroke="#0B0B0B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      ) : type === 'rings' ? (
        <svg
          width="96"
          height="78"
          viewBox="0 0 104 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
          aria-hidden="true"
        >
          <ellipse cx="42" cy="48" rx="22" ry="16" stroke="#F5B81D" strokeWidth="8" />
          <ellipse cx="64" cy="36" rx="20" ry="14" stroke="#E5A80F" strokeWidth="8" />
          <ellipse cx="52" cy="54" rx="18" ry="12" stroke="#FCD34D" strokeWidth="6" />
        </svg>
      ) : (
        <svg
          width="96"
          height="78"
          viewBox="0 0 104 84"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mb-2"
          aria-hidden="true"
        >
          <rect x="14" y="24" width="76" height="44" rx="6" stroke="#F5B81D" strokeWidth="2.5" fill="#1D1D1D" />
          <text
            x="52"
            y="49"
            textAnchor="middle"
            fill="#F5B81D"
            fontFamily="Oswald, sans-serif"
            fontWeight="700"
            fontSize="18"
          >
            4× PACK
          </text>
        </svg>
      )}
      <span className="font-display text-xs uppercase tracking-[0.18em] text-neutral-300 text-center">
        {name}
      </span>
    </div>
  );
}

export function MenuCard({
  item,
  language,
  selectedVariant,
  onSelectVariant,
  selectedSizeId,
  onSelectSize,
  isFavorite = false,
  onToggleFavorite,
  index,
  onSelect,
}: MenuCardProps) {
  const [imgError, setImgError] = useState(false);

  const displayName = language === 'es' ? item.nameEs : item.name;
  const displayIngredients = language === 'es' ? item.ingredientsEs : item.ingredients;
  const displayTag = language === 'es' ? item.tagEs : item.tag;
  const displayCategory = CATEGORY_LABELS[item.category][language];
  const badgeLabel = item.featuredBadge
    ? FEATURED_BADGE_LABELS[item.featuredBadge][language]
    : null;
  const activeVariant = selectedVariant ?? item.variants?.[0];
  const variantGroupLabel = language === 'es' ? item.variantLabelEs : item.variantLabel;
  const activeSize = resolveItemSize(item, selectedSizeId);
  const sizeGroupLabel = language === 'es' ? item.sizeLabelEs : item.sizeLabel;
  const activeImage = resolveItemImage(item, activeVariant, activeSize?.id);
  const activePrice = resolveItemPrice(item, activeVariant, activeSize?.id);
  const tierLabel = resolveItemTierLabel(item, activeVariant, language);
  const imageScale = activeSize?.scale ?? 1;
  const activeVariantMeta = activeVariant ? item.variantMeta?.[activeVariant] : undefined;
  const isRepresentativeCan =
    activeSize?.container === 'can' && activeVariantMeta?.canMatchesBrand === false;

  useEffect(() => {
    setImgError(false);
  }, [activeImage]);

  const cornerSizeLabel = activeSize
    ? isRepresentativeCan && activeVariant
      ? `${activeVariant} · ${language === 'es' ? activeSize.labelEs : activeSize.label}`
      : language === 'es'
      ? activeSize.labelEs
      : activeSize.label
    : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.04, 0.2),
        ease: [0.16, 1, 0.3, 1],
      }}
      onClick={() => onSelect(item)}
      className="group cursor-pointer bg-white rounded-xl overflow-hidden border border-black/8 shadow-[0_2px_10px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.09)] transition-shadow duration-200 flex flex-col"
    >
      {/* Top 4:3 Media Frame */}
      <div className="aspect-[4/3] w-full bg-[#0B0B0B] overflow-hidden relative">
        {activeImage && !imgError ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={`${activeImage}-${activeSize?.id ?? 'default'}`}
              src={activeImage}
              alt={
                activeVariant && activeSize
                  ? `${activeVariant} ${language === 'es' ? activeSize.labelEs : activeSize.label}`
                  : displayName
              }
              loading="lazy"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              initial={{ opacity: 0.25, scale: imageScale * 0.97 }}
              animate={{ opacity: 1, scale: imageScale }}
              exit={{ opacity: 0.2 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full object-cover group-hover:brightness-105 transition-[filter] duration-200"
            />
          </AnimatePresence>
        ) : item.graphic ? (
          <div className="w-full h-full group-hover:scale-105 transition-transform duration-300 ease-out">
            <CardGraphicArtwork type={item.graphic} name={displayCategory} />
          </div>
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#181818] text-neutral-300 p-4 text-center">
            <Utensils className="w-7 h-7 text-[#F5B81D] mb-2" aria-hidden="true" />
            <span className="font-display text-sm uppercase tracking-wider">
              {activeVariant ? `${activeVariant}` : displayName}
            </span>
            {activeSize && (
              <span className="text-xs text-neutral-400 mt-0.5">
                {language === 'es' ? activeSize.labelEs : activeSize.label}
              </span>
            )}
          </div>
        )}

        {badgeLabel && (
          <span
            className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md font-display text-[11px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap ${
              item.featuredBadge === 'most-popular'
                ? 'bg-[#F5B81D] text-[#0B0B0B]'
                : 'bg-[#0B0B0B]/90 text-[#F5B81D] border border-[#F5B81D]/70'
            }`}
          >
            {badgeLabel}
          </span>
        )}

        {onToggleFavorite && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleFavorite();
            }}
            aria-pressed={isFavorite}
            aria-label={
              isFavorite
                ? language === 'es'
                  ? `Quitar ${displayName} de favoritos`
                  : `Remove ${displayName} from favorites`
                : language === 'es'
                ? `Agregar ${displayName} a favoritos`
                : `Save ${displayName} to favorites`
            }
            className={`absolute top-2.5 right-2.5 z-10 w-9 h-9 rounded-full border flex items-center justify-center transition-[transform,background-color,color,border-color] duration-150 active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              isFavorite
                ? 'bg-[#F5B81D] text-[#0B0B0B] border-[#F5B81D] shadow-md'
                : 'bg-[#0B0B0B]/75 text-white border-white/20 hover:border-[#F5B81D] hover:text-[#F5B81D]'
            }`}
          >
            <Heart
              className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`}
              aria-hidden="true"
            />
          </button>
        )}

        {cornerSizeLabel && (
          <span className="absolute bottom-2.5 right-2.5 z-10 px-2 py-0.5 rounded bg-[#0B0B0B]/85 backdrop-blur-xs border border-white/15 text-[10px] font-semibold uppercase tracking-wider text-neutral-100 whitespace-nowrap tabular-nums">
            {cornerSizeLabel}
          </span>
        )}
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col">
        {/* Zero-pill unboxed metadata line */}
        <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 mb-1">
          {tierLabel && activeSize ? (
            <>
              {tierLabel} <span aria-hidden="true">·</span> {activeSize.shortLabel}{' '}
              <span aria-hidden="true">·</span> 21+
            </>
          ) : displayTag ? (
            <>
              {displayTag} <span aria-hidden="true">·</span> {item.calories}
            </>
          ) : (
            <>
              {displayCategory} <span aria-hidden="true">·</span> {item.calories}
            </>
          )}
        </p>

        <h3 className="font-display text-xl font-bold uppercase tracking-tight text-neutral-950 leading-snug group-hover:text-amber-700 transition-colors">
          {displayName}
        </h3>

        <p className="text-sm text-neutral-600 mt-1.5 leading-snug line-clamp-2">
          {displayIngredients}
        </p>

        {item.variants && item.variants.length > 0 && (
          <div
            role="group"
            aria-label={variantGroupLabel ?? displayName}
            className="mt-3 flex flex-wrap gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {item.variants.map((variant) => {
              const isSelected = activeVariant === variant;
              return (
                <button
                  key={variant}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectVariant?.(variant);
                  }}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-semibold leading-tight border transition-colors whitespace-nowrap min-h-[28px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B] ${
                    isSelected
                      ? 'bg-[#0B0B0B] text-[#F5B81D] border-[#0B0B0B]'
                      : 'bg-[#FAF9F6] text-neutral-700 border-black/12 hover:border-black/35 hover:text-neutral-950'
                  }`}
                >
                  {variant}
                </button>
              );
            })}
          </div>
        )}

        {item.sizes && item.sizes.length > 0 && (
          <div
            role="group"
            aria-label={sizeGroupLabel ?? (language === 'es' ? 'Tamaño' : 'Size')}
            className="mt-2 pt-2 border-t border-black/8 flex flex-wrap gap-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {item.sizes.map((size) => {
              const isSelected = activeSize?.id === size.id;
              return (
                <button
                  key={size.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectSize?.(size.id);
                  }}
                  className={`px-2 py-1 rounded-md text-[11px] font-semibold leading-tight border transition-colors whitespace-nowrap min-h-[28px] tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B] ${
                    isSelected
                      ? 'bg-[#F5B81D] text-[#0B0B0B] border-[#F5B81D]'
                      : 'bg-[#FAF9F6] text-neutral-700 border-black/12 hover:border-black/35 hover:text-neutral-950'
                  }`}
                >
                  {language === 'es' ? size.labelEs : size.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-auto pt-4 flex items-center justify-between gap-3">
          <span className="font-display text-xl font-bold text-[#0B0B0B] tabular-nums">
            ${activePrice.toFixed(2)}
          </span>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect(item);
            }}
            aria-label={
              language === 'es'
                ? `Ver detalles de ${displayName}`
                : `View details for ${displayName}`
            }
            className="w-11 h-11 rounded-full bg-[#0B0B0B] text-white group-hover:bg-[#F5B81D] group-hover:text-[#0B0B0B] hover:bg-[#F5B81D] hover:text-[#0B0B0B] active:scale-95 transition-colors flex items-center justify-center shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B]"
          >
            <Plus className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
