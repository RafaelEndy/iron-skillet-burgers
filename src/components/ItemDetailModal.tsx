import { memo, useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Hash, Phone, ShoppingBag, Smartphone, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  FEATURED_BADGE_LABELS,
  RESTAURANT_INFO,
  UI_COPY,
  resolveItemImage,
  resolveItemPrice,
  resolveItemSize,
  resolveItemTierLabel,
  type CartItem,
  type Language,
  type MenuItem,
} from '../data/menuData';
import { CardGraphicArtwork } from './MenuCard';

interface ModalMediaHeaderProps {
  activeImage?: string;
  alt: string;
  graphic?: MenuItem['graphic'];
  displayCategory: string;
  badgeLabel: string | null;
  featuredBadge?: MenuItem['featuredBadge'];
  cornerSizeLabel?: string;
  imageScale: number;
  imgError: boolean;
  onImageError: () => void;
}

const ModalMediaHeader = memo(function ModalMediaHeader({
  activeImage,
  alt,
  graphic,
  displayCategory,
  badgeLabel,
  featuredBadge,
  cornerSizeLabel,
  imageScale,
  imgError,
  onImageError,
}: ModalMediaHeaderProps) {
  return (
    <div className="h-44 sm:h-52 md:h-56 w-full bg-[#121212] shrink-0 overflow-hidden relative">
      {activeImage && !imgError ? (
        <img
          src={activeImage}
          alt={alt}
          referrerPolicy="no-referrer"
          decoding="async"
          onError={onImageError}
          style={{ transform: `scale(${imageScale})` }}
          className="w-full h-full object-cover transition-[transform,opacity] duration-200 ease-out will-change-transform"
        />
      ) : graphic ? (
        <CardGraphicArtwork type={graphic} name={displayCategory} />
      ) : null}

      {badgeLabel && (
        <span
          className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-md font-display text-[11px] font-bold uppercase tracking-wider shadow-md whitespace-nowrap ${
            featuredBadge === 'most-popular'
              ? 'bg-[#F5B81D] text-[#0B0B0B]'
              : 'bg-[#0B0B0B]/92 text-[#F5B81D] border border-[#F5B81D]/70'
          }`}
        >
          {badgeLabel}
        </span>
      )}

      {cornerSizeLabel && (
        <span className="absolute bottom-3 right-3 z-10 px-2.5 py-1 rounded-md bg-[#0B0B0B]/90 text-white border border-white/15 font-display text-[11px] font-semibold uppercase tracking-wider whitespace-nowrap">
          {cornerSizeLabel}
        </span>
      )}
    </div>
  );
});

interface ItemDetailModalProps {
  item: MenuItem | null;
  language: Language;
  selectedVariant?: string;
  onSelectVariant: (variant: string) => void;
  selectedSizeId?: string;
  onSelectSize: (sizeId: string) => void;
  tableNumber: string;
  onTableNumberChange: (value: string) => void;
  onAddToCart: (cartItem: Omit<CartItem, 'quantity'>) => void;
  onClose: () => void;
}

export function ItemDetailModal({
  item,
  language,
  selectedVariant,
  onSelectVariant,
  selectedSizeId,
  onSelectSize,
  tableNumber,
  onTableNumberChange,
  onAddToCart,
  onClose,
}: ItemDetailModalProps) {
  const [selectedAddOnIds, setSelectedAddOnIds] = useState<string[]>([]);
  const [selectedBeverage, setSelectedBeverage] = useState<string>('');
  const [specialInstructions, setSpecialInstructions] = useState<string>('');
  const [mode, setMode] = useState<'details' | 'server-card'>('details');
  const [imgError, setImgError] = useState(false);

  const copy = UI_COPY[language];
  const activeVariant = selectedVariant ?? item?.variants?.[0];
  const activeSize = item ? resolveItemSize(item, selectedSizeId) : undefined;
  const activeMeta =
    item && activeVariant ? item.variantMeta?.[activeVariant] : undefined;
  const activeImage = item
    ? resolveItemImage(item, activeVariant, activeSize?.id)
    : undefined;
  const basePrice = item
    ? resolveItemPrice(item, activeVariant, activeSize?.id)
    : 0;
  const tierLabel = item
    ? resolveItemTierLabel(item, activeVariant, language)
    : undefined;
  const imageScale = activeSize?.scale ?? 1;
  const variantGroupLabel = item
    ? language === 'es'
      ? item.variantLabelEs
      : item.variantLabel
    : undefined;
  const sizeGroupLabel = item
    ? language === 'es'
      ? item.sizeLabelEs
      : item.sizeLabel
    : undefined;
  const activeSizeLabel = activeSize
    ? language === 'es'
      ? activeSize.labelEs
      : activeSize.label
    : undefined;
  const isRepresentativeCan = Boolean(
    activeSize?.container === 'can' && activeMeta && !activeMeta.canMatchesBrand
  );
  const cornerSizeLabel = activeSizeLabel
    ? isRepresentativeCan && activeVariant
      ? `${activeVariant} · ${activeSizeLabel}`
      : activeSizeLabel
    : undefined;

  const beverageGroupLabel = item
    ? language === 'es'
      ? item.beverageLabelEs
      : item.beverageLabel
    : undefined;
  const activeBeverage = item?.beverageChoices?.length
    ? item.beverageChoices.includes(selectedBeverage)
      ? selectedBeverage
      : item.beverageChoices[0]
    : undefined;

  const isLargeDrinkSelected = selectedAddOnIds.includes('large-soda');
  const drinkSizeStatusLabel = isLargeDrinkSelected
    ? copy.drink32ozSelected
    : copy.drink22ozIncluded;

  useEffect(() => {
    setSelectedAddOnIds([]);
    setSelectedBeverage(item?.beverageChoices?.[0] ?? '');
    setSpecialInstructions('');
    setMode('details');
    setImgError(false);
  }, [item]);

  useEffect(() => {
    setImgError(false);
  }, [activeImage]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [item, onClose]);

  const toggleAddOn = useCallback((id: string) => {
    setSelectedAddOnIds((prev) =>
      prev.includes(id) ? prev.filter((idItem) => idItem !== id) : [...prev, id]
    );
  }, []);

  const handleImageError = useCallback(() => {
    setImgError(true);
  }, []);

  const selectedAddOns =
    item?.addOns?.filter((addOn) => selectedAddOnIds.includes(addOn.id)) ?? [];

  const totalPrice = item
    ? basePrice + selectedAddOns.reduce((sum, a) => sum + a.price, 0)
    : 0;

  const displayName = item ? (language === 'es' ? item.nameEs : item.name) : '';
  const displayIngredients = item
    ? language === 'es'
      ? item.ingredientsEs
      : item.ingredients
    : '';
  const displayDescription = item
    ? language === 'es'
      ? item.fullDescriptionEs
      : item.fullDescription
    : '';
  const displayTag = item ? (language === 'es' ? item.tagEs : item.tag) : undefined;
  const displayAllergens = item
    ? language === 'es'
      ? item.allergensEs
      : item.allergens
    : '';
  const displayCategory = item ? CATEGORY_LABELS[item.category][language] : '';
  const badgeLabel =
    item && item.featuredBadge
      ? FEATURED_BADGE_LABELS[item.featuredBadge][language]
      : null;

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-item-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80"
            aria-hidden="true"
          />

          {/* Modal Sheet */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.985 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full sm:max-w-2xl bg-white text-neutral-950 rounded-t-2xl sm:rounded-2xl overflow-hidden shadow-2xl max-h-[92vh] flex flex-col will-change-transform"
          >
            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label={language === 'es' ? 'Cerrar detalles' : 'Close item details'}
              className="absolute top-3 right-3 z-20 w-10 h-10 rounded-full bg-black/75 text-white hover:bg-[#F5B81D] hover:text-[#0B0B0B] transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>

            {mode === 'server-card' ? (
              /* High-Contrast Table QR Server Card */
              <div className="p-6 sm:p-8 bg-[#0B0B0B] text-white flex-1 overflow-y-auto space-y-5">
                <div className="flex items-center justify-between gap-3 border-b border-white/15 pb-4 pr-10">
                  <span className="text-xs font-semibold uppercase tracking-widest text-[#F5B81D]">
                    {copy.serverCardBadge}
                  </span>
                  <span className="font-display text-lg font-bold text-[#F5B81D] tabular-nums">
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>

                <div>
                  <h2
                    id="modal-item-title"
                    className="font-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-white leading-none"
                  >
                    {displayName}
                  </h2>
                  {(activeVariant || activeSizeLabel) && (
                    <div className="mt-2 space-y-1">
                      <p className="font-display text-xl sm:text-2xl font-bold uppercase tracking-wide text-[#F5B81D]">
                        {activeVariant && activeSizeLabel
                          ? `${activeVariant} · ${activeSizeLabel}`
                          : activeVariant
                          ? `${variantGroupLabel ? `${variantGroupLabel}: ` : ''}${activeVariant}`
                          : activeSizeLabel}
                      </p>
                      {tierLabel && (
                        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-400">
                          {tierLabel}
                          {activeSize ? ` · ${activeSize.shortLabel}` : ''}
                        </p>
                      )}
                    </div>
                  )}
                  <p className="text-sm text-neutral-300 mt-3 leading-relaxed">
                    {displayIngredients}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-xl border border-[#F5B81D]/40 bg-[#F5B81D]/10 px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-widest text-[#F5B81D]">
                      {copy.tableLabel}
                    </p>
                    <p className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-wide text-white tabular-nums leading-tight">
                      {tableNumber
                        ? `${copy.tableDisplayPrefix} ${tableNumber}`
                        : copy.tableUnset}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="relative">
                      <Hash
                        className="w-3.5 h-3.5 text-neutral-400 pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        inputMode="text"
                        value={tableNumber}
                        onChange={(e) => onTableNumberChange(e.target.value)}
                        maxLength={8}
                        placeholder={copy.tablePlaceholder}
                        aria-label={copy.tableLabel}
                        className="w-24 sm:w-28 pl-7 pr-2.5 py-2 rounded-lg bg-[#161616] border border-white/25 text-white placeholder:text-neutral-500 text-sm font-semibold tabular-nums uppercase focus:outline-none focus:border-[#F5B81D] min-h-[40px]"
                      />
                    </div>
                  </div>
                </div>

                {(activeBeverage || selectedAddOns.length > 0 || specialInstructions.trim()) && (
                  <div className="border border-white/15 rounded-xl p-4 bg-white/5 space-y-2">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#F5B81D]">
                      {copy.selectedCustomizations}
                    </p>
                    <ul className="space-y-1.5 text-sm text-white">
                      {activeBeverage && (
                        <li className="flex items-center justify-between gap-2">
                          <span>
                            {beverageGroupLabel ?? (language === 'es' ? 'Bebida' : 'Beverage')}:{' '}
                            <strong className="text-[#F5B81D]">{activeBeverage}</strong>
                          </span>
                          <span className="text-xs uppercase tracking-wider text-neutral-400">
                            {drinkSizeStatusLabel}
                          </span>
                        </li>
                      )}
                      {selectedAddOns.map((addOn) => (
                        <li key={addOn.id} className="flex items-center justify-between gap-2">
                          <span>+ {language === 'es' ? addOn.labelEs : addOn.label}</span>
                          <span className="tabular-nums text-neutral-300">
                            ${addOn.price.toFixed(2)}
                          </span>
                        </li>
                      ))}
                      {specialInstructions.trim() && (
                        <li className="pt-1.5 border-t border-white/10 text-xs text-neutral-300 italic">
                          “{specialInstructions.trim()}”
                        </li>
                      )}
                    </ul>
                  </div>
                )}

                <p className="text-xs text-neutral-400">
                  {copy.serverCardNote}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  <a
                    href={RESTAURANT_INFO.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] text-[#0B0B0B] font-display text-base font-bold uppercase tracking-wider px-4 py-3 rounded-lg min-h-[44px]"
                  >
                    <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{copy.callCounter}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setMode('details')}
                    className="inline-flex items-center justify-center border border-white/25 text-white hover:bg-white/10 font-display text-base font-bold uppercase tracking-wider px-4 py-3 rounded-lg min-h-[44px]"
                  >
                    {copy.backToDetails}
                  </button>
                </div>
              </div>
            ) : (
              /* Standard Item Details & Order-Ahead View */
              <>
                <ModalMediaHeader
                  activeImage={activeImage}
                  alt={
                    activeVariant && activeSizeLabel
                      ? `${activeVariant} ${activeSizeLabel}`
                      : displayName
                  }
                  graphic={item.graphic}
                  displayCategory={displayCategory}
                  badgeLabel={badgeLabel}
                  featuredBadge={item.featuredBadge}
                  cornerSizeLabel={cornerSizeLabel}
                  imageScale={imageScale}
                  imgError={imgError}
                  onImageError={handleImageError}
                />

                <div className="p-4 sm:p-5 overflow-y-auto overscroll-contain space-y-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
                      {tierLabel && activeSize
                        ? `${tierLabel} · ${activeSize.shortLabel} · ${item.calories}`
                        : `${displayCategory}${displayTag ? ` · ${displayTag}` : ''} · ${item.calories}`}
                    </p>
                    <div className="flex items-baseline justify-between gap-4 mt-1">
                      <h2
                        id="modal-item-title"
                        className="font-display text-2xl sm:text-3xl font-bold uppercase tracking-tight text-neutral-950"
                      >
                        {displayName}
                      </h2>
                      <span className="font-display text-2xl font-bold text-[#0B0B0B] tabular-nums shrink-0">
                        ${totalPrice.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-sm text-neutral-600 mt-2 leading-relaxed">
                      {displayDescription}
                    </p>
                    <p className="text-xs text-neutral-500 mt-2">
                      {copy.allergensLabel}: {displayAllergens}
                    </p>
                  </div>

                  {/* Selectable Flavor / Brand / Cocktail */}
                  {item.variants && item.variants.length > 0 && (
                    <div className="border-t border-black/10 pt-4 space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                        {language === 'es'
                          ? `Elige tu ${variantGroupLabel ?? 'Opción'}`
                          : `Choose ${variantGroupLabel ?? 'Option'}`}
                      </p>
                      <div
                        role="group"
                        aria-label={variantGroupLabel ?? displayName}
                        className="grid grid-cols-2 gap-2"
                      >
                        {item.variants.map((variant) => {
                          const isSelected = activeVariant === variant;
                          return (
                            <button
                              key={variant}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onSelectVariant(variant)}
                              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B] ${
                                isSelected
                                  ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#F5B81D]'
                                  : 'border-black/12 bg-[#FAF9F6] text-neutral-800 hover:border-black/30'
                              }`}
                            >
                              <span>{variant}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Selectable Container / Size */}
                  {item.sizes && item.sizes.length > 0 && (
                    <div className="border-t border-black/10 pt-4 space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                          {language === 'es'
                            ? `Elige tu ${sizeGroupLabel ?? 'Tamaño'}`
                            : `Choose ${sizeGroupLabel ?? 'Size'}`}
                        </p>
                        {tierLabel && (
                          <span className="text-[11px] font-semibold uppercase tracking-wide text-neutral-500">
                            {tierLabel}
                          </span>
                        )}
                      </div>
                      <div
                        role="group"
                        aria-label={sizeGroupLabel ?? 'Size'}
                        className="grid grid-cols-2 gap-2"
                      >
                        {item.sizes.map((size) => {
                          const isSelected = activeSize?.id === size.id;
                          const sizePrice = size.basePrice + (activeMeta?.priceDelta ?? 0);
                          return (
                            <button
                              key={size.id}
                              type="button"
                              aria-pressed={isSelected}
                              onClick={() => onSelectSize(size.id)}
                              className={`flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-lg border text-sm font-semibold transition-colors min-h-[44px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B] ${
                                isSelected
                                  ? 'border-[#F5B81D] bg-[#F5B81D] text-[#0B0B0B]'
                                  : 'border-black/12 bg-[#FAF9F6] text-neutral-800 hover:border-black/30'
                              }`}
                            >
                              <span className="truncate">
                                {language === 'es' ? size.labelEs : size.label}
                              </span>
                              <span className="tabular-nums text-xs font-bold shrink-0">
                                ${sizePrice.toFixed(2)}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Interactive Add-ons & Beverage Choice */}
                  {((item.beverageChoices && item.beverageChoices.length > 0) ||
                    (item.addOns && item.addOns.length > 0)) && (
                    <div className="border-t border-black/10 pt-4 space-y-3">
                      <p className="text-xs font-bold uppercase tracking-wider text-neutral-900">
                        {copy.customizeLabel}
                      </p>

                      {item.beverageChoices && item.beverageChoices.length > 0 && (
                        <div className="space-y-2">
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-xs font-semibold uppercase tracking-wider text-neutral-700">
                              {beverageGroupLabel ??
                                (language === 'es' ? 'Bebida Incluida' : 'Beverage Choice')}
                            </p>
                            <span
                              className={`text-[11px] font-semibold uppercase tracking-wide transition-colors duration-150 ${
                                isLargeDrinkSelected ? 'text-amber-700' : 'text-neutral-500'
                              }`}
                            >
                              {drinkSizeStatusLabel}
                            </span>
                          </div>
                          <div
                            role="group"
                            aria-label={
                              beverageGroupLabel ??
                              (language === 'es' ? 'Bebida Incluida' : 'Beverage Choice')
                            }
                            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2"
                          >
                            {item.beverageChoices.map((drink) => {
                              const isSelected = activeBeverage === drink;
                              return (
                                <button
                                  key={drink}
                                  type="button"
                                  aria-pressed={isSelected}
                                  onClick={() => setSelectedBeverage(drink)}
                                  className={`flex items-center justify-between gap-1 px-2.5 py-2 rounded-lg border text-xs font-semibold transition-[transform,opacity,background-color,border-color,color] duration-150 active:scale-[0.98] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B] ${
                                    isSelected
                                      ? 'border-[#0B0B0B] bg-[#0B0B0B] text-[#F5B81D]'
                                      : 'border-black/12 bg-[#FAF9F6] text-neutral-800 hover:border-black/30'
                                  }`}
                                >
                                  <span className="truncate">{drink}</span>
                                  {isSelected && (
                                    <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  )}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {item.addOns && item.addOns.length > 0 && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {item.addOns.map((addOn) => {
                            const checked = selectedAddOnIds.includes(addOn.id);
                            return (
                              <button
                                key={addOn.id}
                                type="button"
                                onClick={() => toggleAddOn(addOn.id)}
                                className={`w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-lg border text-left text-xs sm:text-sm transition-[transform,opacity,background-color,border-color,color] duration-150 active:scale-[0.99] min-h-[42px] ${
                                  checked
                                    ? 'border-[#0B0B0B] bg-[#F5B81D]/15 text-neutral-950 font-medium'
                                    : 'border-black/10 bg-[#FAF9F6] text-neutral-700 hover:border-black/25'
                                }`}
                              >
                                <span className="flex items-center gap-2.5">
                                  <span
                                    className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                                      checked
                                        ? 'bg-[#0B0B0B] border-[#0B0B0B] text-[#F5B81D]'
                                        : 'border-neutral-400 bg-white'
                                    }`}
                                  >
                                    {checked && <Check className="w-3.5 h-3.5" aria-hidden="true" />}
                                  </span>
                                  <span>{language === 'es' ? addOn.labelEs : addOn.label}</span>
                                </span>
                                <span className="tabular-nums font-semibold text-neutral-900 shrink-0">
                                  +${addOn.price.toFixed(2)}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Special Instructions (optional) */}
                  <div className="border-t border-black/10 pt-3.5 space-y-1.5">
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="modal-special-instructions"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-900"
                      >
                        {copy.specialInstructionsLabel}
                      </label>
                      <span className="text-[11px] text-neutral-500">
                        {copy.specialInstructionsOptional}
                      </span>
                    </div>
                    <input
                      id="modal-special-instructions"
                      type="text"
                      value={specialInstructions}
                      onChange={(e) => setSpecialInstructions(e.target.value)}
                      maxLength={140}
                      placeholder={copy.specialInstructionsPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-black/15 bg-[#FAF9F6] text-neutral-950 placeholder:text-neutral-400 text-xs sm:text-sm focus:outline-none focus:border-[#0B0B0B] focus:bg-white transition-colors min-h-[42px]"
                    />
                  </div>

                  {/* Single Primary Add to Order Button + Compact Server View Link */}
                  <div className="border-t border-black/10 pt-3.5 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!item) return;
                        const cleanedNotes = specialInstructions.trim();
                        const sortedAddOnIds = [...selectedAddOnIds].sort().join(',');
                        const cartItemId = [
                          item.id,
                          activeVariant ?? '',
                          activeSize?.id ?? '',
                          activeBeverage ?? '',
                          sortedAddOnIds,
                          cleanedNotes.toLowerCase(),
                        ].join('|');

                        onAddToCart({
                          cartItemId,
                          itemId: item.id,
                          name: item.name,
                          nameEs: item.nameEs,
                          image: activeImage,
                          unitPrice: totalPrice,
                          variant: activeVariant,
                          sizeLabel: activeSize?.label,
                          sizeLabelEs: activeSize?.labelEs,
                          beverage: activeBeverage,
                          beverageSize: activeBeverage
                            ? isLargeDrinkSelected
                              ? '32oz'
                              : '22oz'
                            : undefined,
                          addOns: selectedAddOns.map((a) => ({
                            id: a.id,
                            label: a.label,
                            labelEs: a.labelEs,
                            price: a.price,
                          })),
                          specialInstructions: cleanedNotes || undefined,
                        });
                        onClose();
                      }}
                      className="w-full inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] active:scale-[0.99] text-[#0B0B0B] font-display text-base sm:text-lg font-bold uppercase tracking-wider px-5 py-3 rounded-lg transition-[transform,background-color] duration-150 min-h-[48px] tabular-nums shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B0B0B]"
                    >
                      <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span>
                        {copy.addToOrderPrefix} — ${totalPrice.toFixed(2)}
                      </span>
                    </button>

                    <div className="flex justify-center">
                      <button
                        type="button"
                        onClick={() => setMode('server-card')}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-[#0B0B0B] transition-colors py-1 focus-visible:outline-2 focus-visible:outline-[#0B0B0B] rounded"
                      >
                        <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{copy.serverCardBtn}</span>
                      </button>
                    </div>
                  </div>
                </div>
              </>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
