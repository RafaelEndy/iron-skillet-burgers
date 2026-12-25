import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Clock,
  ExternalLink,
  FileText,
  Hash,
  Minus,
  Plus,
  RotateCcw,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  RESTAURANT_INFO,
  UI_COPY,
  type CartItem,
  type Language,
  type RecentOrder,
} from '../data/menuData';

const AUSTIN_TAX_RATE = 0.0825;

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  recentOrders: RecentOrder[];
  language: Language;
  tableNumber: string;
  onTableNumberChange: (value: string) => void;
  orderNotes: string;
  onOrderNotesChange: (value: string) => void;
  onUpdateQuantity: (cartItemId: string, delta: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onClearCart: () => void;
  onRecordOrder: (provider: 'DoorDash' | 'UberEats') => void;
  onReorder: (order: RecentOrder) => void;
  onDeleteRecentOrder: (orderId: string) => void;
  onClearRecentOrders: () => void;
  onClose: () => void;
}

function formatOrderTimestamp(iso: string, language: Language): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat(language === 'es' ? 'es-US' : 'en-US', {
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    }).format(date);
  } catch {
    return iso;
  }
}

export function CartDrawer({
  isOpen,
  items,
  recentOrders,
  language,
  tableNumber,
  onTableNumberChange,
  orderNotes,
  onOrderNotesChange,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onRecordOrder,
  onReorder,
  onDeleteRecentOrder,
  onClearRecentOrders,
  onClose,
}: CartDrawerProps) {
  const [activeTab, setActiveTab] = useState<'current' | 'recent'>('current');
  const copy = UI_COPY[language];

  useEffect(() => {
    if (!isOpen) return;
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
  }, [isOpen, onClose]);

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const tax = subtotal * AUSTIN_TAX_RATE;
  const total = subtotal + tax;

  const handleReorderClick = (order: RecentOrder) => {
    onReorder(order);
    setActiveTab('current');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="cart-drawer-title"
        >
          {/* Fast solid semi-transparent backdrop (no backdrop-blur) */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80"
            aria-hidden="true"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-white text-neutral-950 h-full shadow-2xl flex flex-col will-change-transform"
          >
            {/* Header */}
            <div className="bg-[#0B0B0B] text-white px-5 pt-4 pb-3 border-b border-white/10 shrink-0 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-[#F5B81D]" aria-hidden="true" />
                  <h2
                    id="cart-drawer-title"
                    className="font-display text-2xl font-bold uppercase tracking-wide leading-none"
                  >
                    {copy.cartTitle}
                  </h2>
                </div>

                <div className="flex items-center gap-2">
                  {activeTab === 'current' && items.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs font-semibold text-neutral-400 hover:text-[#F5B81D] transition-colors px-2 py-1 focus-visible:outline-2 focus-visible:outline-white rounded"
                    >
                      {copy.cartClearAll}
                    </button>
                  )}
                  {activeTab === 'recent' && recentOrders.length > 0 && (
                    <button
                      type="button"
                      onClick={onClearRecentOrders}
                      className="text-xs font-semibold text-neutral-400 hover:text-[#F5B81D] transition-colors px-2 py-1 focus-visible:outline-2 focus-visible:outline-white rounded"
                    >
                      {copy.recentClearHistory}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label={language === 'es' ? 'Cerrar bolsa' : 'Close order bag'}
                    className="w-9 h-9 rounded-full bg-white/10 hover:bg-[#F5B81D] text-white hover:text-[#0B0B0B] transition-colors flex items-center justify-center focus-visible:outline-2 focus-visible:outline-white"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Drawer Tab Switcher */}
              <div
                role="tablist"
                aria-label={language === 'es' ? 'Vistas de la orden' : 'Order views'}
                className="grid grid-cols-2 gap-1.5 bg-white/8 p-1 rounded-lg border border-white/10"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'current'}
                  onClick={() => setActiveTab('current')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors min-h-[36px] focus-visible:outline-2 focus-visible:outline-white ${
                    activeTab === 'current'
                      ? 'bg-[#F5B81D] text-[#0B0B0B]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{copy.cartTabCurrent}</span>
                  {itemCount > 0 && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold tabular-nums leading-none ${
                        activeTab === 'current'
                          ? 'bg-[#0B0B0B] text-[#F5B81D]'
                          : 'bg-white/15 text-white'
                      }`}
                    >
                      {itemCount}
                    </span>
                  )}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'recent'}
                  onClick={() => setActiveTab('recent')}
                  className={`inline-flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-md text-xs font-bold uppercase tracking-wider transition-colors min-h-[36px] focus-visible:outline-2 focus-visible:outline-white ${
                    activeTab === 'recent'
                      ? 'bg-[#F5B81D] text-[#0B0B0B]'
                      : 'text-neutral-300 hover:text-white'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span className="truncate">{copy.cartTabRecent}</span>
                  {recentOrders.length > 0 && (
                    <span
                      className={`inline-flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full text-[10px] font-bold tabular-nums leading-none ${
                        activeTab === 'recent'
                          ? 'bg-[#0B0B0B] text-[#F5B81D]'
                          : 'bg-white/15 text-white'
                      }`}
                    >
                      {recentOrders.length}
                    </span>
                  )}
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4">
              {activeTab === 'recent' ? (
                recentOrders.length === 0 ? (
                  <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4 py-10 space-y-3">
                    <div className="w-14 h-14 rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-neutral-400">
                      <Clock className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <p className="font-display text-xl font-bold uppercase tracking-tight text-neutral-900">
                      {copy.recentEmptyTitle}
                    </p>
                    <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
                      {copy.recentEmptySubtitle}
                    </p>
                    <button
                      type="button"
                      onClick={() => setActiveTab('current')}
                      className="mt-2 inline-flex items-center justify-center bg-[#F5B81D] hover:bg-[#eab015] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors min-h-[42px]"
                    >
                      {copy.cartTabCurrent}
                    </button>
                  </div>
                ) : (
                  <ul className="space-y-3">
                    {recentOrders.map((order) => (
                      <li
                        key={order.id}
                        className="rounded-xl border border-black/12 bg-[#FAF9F6] p-3.5 space-y-3"
                      >
                        <div className="flex items-start justify-between gap-2 pb-2 border-b border-black/8">
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="font-display text-sm font-bold uppercase tracking-wide text-[#0B0B0B]">
                                {order.provider}
                              </span>
                              <span className="text-neutral-300" aria-hidden="true">
                                ·
                              </span>
                              <span className="text-[11px] font-medium text-neutral-500 tabular-nums">
                                {formatOrderTimestamp(order.createdAt, language)}
                              </span>
                            </div>
                            {order.tableNumber && (
                              <p className="text-[11px] font-semibold text-amber-700 mt-0.5 uppercase tracking-wide">
                                {copy.tableDisplayPrefix} {order.tableNumber}
                              </p>
                            )}
                          </div>
                          <span className="font-display text-base font-bold text-[#0B0B0B] tabular-nums shrink-0">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>

                        <ul className="space-y-1.5 text-xs text-neutral-700">
                          {order.items.map((item) => {
                            const itemName = language === 'es' ? item.nameEs : item.name;
                            const sizeDisplay =
                              language === 'es' ? item.sizeLabelEs : item.sizeLabel;
                            const detailParts = [
                              item.variant,
                              sizeDisplay,
                              item.beverage
                                ? `${item.beverage}${item.beverageSize ? ` (${item.beverageSize})` : ''}`
                                : undefined,
                            ].filter(Boolean);
                            return (
                              <li key={item.cartItemId} className="space-y-0.5">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="font-semibold text-neutral-900">
                                    {item.quantity}× {itemName}
                                  </span>
                                  <span className="tabular-nums text-neutral-500 shrink-0">
                                    ${(item.unitPrice * item.quantity).toFixed(2)}
                                  </span>
                                </div>
                                {detailParts.length > 0 && (
                                  <p className="text-[11px] text-neutral-500 pl-4">
                                    {detailParts.join(' · ')}
                                  </p>
                                )}
                                {item.addOns.length > 0 && (
                                  <p className="text-[11px] text-neutral-500 pl-4">
                                    +{' '}
                                    {item.addOns
                                      .map((a) => (language === 'es' ? a.labelEs : a.label))
                                      .join(', ')}
                                  </p>
                                )}
                                {item.specialInstructions && (
                                  <p className="text-[11px] italic text-neutral-500 pl-4">
                                    “{item.specialInstructions}”
                                  </p>
                                )}
                              </li>
                            );
                          })}
                        </ul>

                        {order.orderNotes && (
                          <p className="text-[11px] italic text-neutral-600 bg-white border border-black/8 rounded-md px-2.5 py-1.5">
                            {order.orderNotes}
                          </p>
                        )}

                        <div className="flex items-center justify-between gap-2 pt-1">
                          <button
                            type="button"
                            onClick={() => handleReorderClick(order)}
                            className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#F5B81D] hover:bg-[#eab015] active:scale-[0.99] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider px-4 py-2 rounded-lg transition-[transform,background-color] duration-150 min-h-[38px] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0B0B0B]"
                          >
                            <RotateCcw className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{copy.recentReorderBtn}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteRecentOrder(order.id)}
                            aria-label={copy.cartRemove}
                            className="w-9 h-9 rounded-lg border border-black/12 bg-white hover:border-red-300 hover:text-red-600 text-neutral-500 flex items-center justify-center transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B0B0B]"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                )
              ) : items.length === 0 ? (
                <div className="h-full min-h-[260px] flex flex-col items-center justify-center text-center px-4 py-10 space-y-3">
                  <div className="w-14 h-14 rounded-full bg-[#FAF9F6] border border-black/10 flex items-center justify-center text-neutral-400">
                    <ShoppingBag className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="font-display text-xl font-bold uppercase tracking-tight text-neutral-900">
                    {copy.cartEmptyTitle}
                  </p>
                  <p className="text-sm text-neutral-500 max-w-xs leading-relaxed">
                    {copy.cartEmptySubtitle}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
                    <a
                      href="#menu"
                      onClick={onClose}
                      className="inline-flex items-center justify-center bg-[#F5B81D] hover:bg-[#eab015] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider px-5 py-2.5 rounded-lg transition-colors min-h-[42px]"
                    >
                      {copy.cartBrowseMenu}
                    </a>
                    {recentOrders.length > 0 && (
                      <button
                        type="button"
                        onClick={() => setActiveTab('recent')}
                        className="inline-flex items-center justify-center gap-1.5 bg-[#0B0B0B] hover:bg-neutral-800 text-white font-display text-sm font-bold uppercase tracking-wider px-4 py-2.5 rounded-lg transition-colors min-h-[42px]"
                      >
                        <Clock className="w-3.5 h-3.5 text-[#F5B81D]" aria-hidden="true" />
                        <span>{copy.cartTabRecent}</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  <ul className="divide-y divide-black/10">
                    {items.map((item) => {
                      const itemName = language === 'es' ? item.nameEs : item.name;
                      const sizeDisplay =
                        language === 'es' ? item.sizeLabelEs : item.sizeLabel;
                      const lineTotal = item.unitPrice * item.quantity;

                      return (
                        <li key={item.cartItemId} className="py-4 first:pt-0 last:pb-0">
                          <div className="flex gap-3">
                            {item.image && (
                              <img
                                src={item.image}
                                alt={itemName}
                                referrerPolicy="no-referrer"
                                decoding="async"
                                className="w-16 h-16 rounded-lg object-cover bg-[#121212] shrink-0"
                              />
                            )}
                            <div className="flex-1 min-w-0">
                              <div className="flex items-start justify-between gap-2">
                                <h3 className="font-display text-base font-bold uppercase tracking-tight text-neutral-950 leading-snug">
                                  {itemName}
                                </h3>
                                <span className="font-display text-base font-bold text-[#0B0B0B] tabular-nums shrink-0">
                                  ${lineTotal.toFixed(2)}
                                </span>
                              </div>

                              {/* Selected options summary */}
                              <div className="mt-1 space-y-0.5 text-xs text-neutral-600">
                                {(item.variant || sizeDisplay) && (
                                  <p className="font-medium text-neutral-800">
                                    {[item.variant, sizeDisplay].filter(Boolean).join(' · ')}
                                  </p>
                                )}
                                {item.beverage && (
                                  <p>
                                    {language === 'es' ? 'Bebida' : 'Drink'}:{' '}
                                    <span className="font-medium text-neutral-800">
                                      {item.beverage}
                                    </span>
                                    {item.beverageSize && (
                                      <span className="text-neutral-500">
                                        {' '}
                                        ({item.beverageSize})
                                      </span>
                                    )}
                                  </p>
                                )}
                                {item.addOns.length > 0 && (
                                  <p>
                                    +{' '}
                                    {item.addOns
                                      .map((a) => (language === 'es' ? a.labelEs : a.label))
                                      .join(', ')}
                                  </p>
                                )}
                                {item.specialInstructions && (
                                  <p className="italic text-neutral-500 bg-[#FAF9F6] border border-black/8 rounded px-2 py-1 mt-1">
                                    “{item.specialInstructions}”
                                  </p>
                                )}
                              </div>

                              {/* Quantity controls + remove */}
                              <div className="mt-2.5 flex items-center justify-between gap-2">
                                <div className="inline-flex items-center rounded-lg border border-black/15 bg-[#FAF9F6]">
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.cartItemId, -1)}
                                    aria-label={
                                      language === 'es'
                                        ? `Reducir cantidad de ${itemName}`
                                        : `Decrease quantity of ${itemName}`
                                    }
                                    className="w-8 h-8 flex items-center justify-center text-neutral-700 hover:bg-black/5 rounded-l-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#0B0B0B]"
                                  >
                                    <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                  <span className="w-7 text-center text-xs font-bold tabular-nums text-neutral-950">
                                    {item.quantity}
                                  </span>
                                  <button
                                    type="button"
                                    onClick={() => onUpdateQuantity(item.cartItemId, 1)}
                                    aria-label={
                                      language === 'es'
                                        ? `Aumentar cantidad de ${itemName}`
                                        : `Increase quantity of ${itemName}`
                                    }
                                    className="w-8 h-8 flex items-center justify-center text-neutral-700 hover:bg-black/5 rounded-r-lg transition-colors focus-visible:outline-2 focus-visible:outline-[#0B0B0B]"
                                  >
                                    <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                                  </button>
                                </div>

                                <button
                                  type="button"
                                  onClick={() => onRemoveItem(item.cartItemId)}
                                  className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-red-600 transition-colors px-2 py-1 rounded focus-visible:outline-2 focus-visible:outline-[#0B0B0B]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                                  <span>{copy.cartRemove}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ul>

                  {/* Order-level Dine-In Table Number */}
                  <div className="border-t border-black/10 pt-4 space-y-2">
                    <div className="flex items-baseline justify-between gap-2">
                      <label
                        htmlFor="cart-table-input"
                        className="text-xs font-bold uppercase tracking-wider text-neutral-900"
                      >
                        {copy.tableLabel}
                      </label>
                      <span className="text-[11px] text-neutral-500">
                        {tableNumber ? copy.tableSaved : copy.tableOptional}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <Hash
                          className="w-4 h-4 text-neutral-400 pointer-events-none absolute left-3 top-1/2 -translate-y-1/2"
                          aria-hidden="true"
                        />
                        <input
                          id="cart-table-input"
                          type="text"
                          inputMode="text"
                          value={tableNumber}
                          onChange={(e) => onTableNumberChange(e.target.value)}
                          maxLength={8}
                          placeholder={copy.tablePlaceholder}
                          className="w-full pl-9 pr-3.5 py-2 rounded-lg border border-black/15 bg-[#FAF9F6] text-neutral-950 placeholder:text-neutral-400 text-sm font-semibold tabular-nums uppercase focus:outline-none focus:border-[#0B0B0B] focus:bg-white transition-colors min-h-[40px]"
                        />
                      </div>
                      {tableNumber && (
                        <button
                          type="button"
                          onClick={() => onTableNumberChange('')}
                          aria-label={copy.tableClear}
                          className="px-3 py-2 rounded-lg border border-black/15 bg-white hover:bg-neutral-100 text-xs font-semibold uppercase tracking-wide text-neutral-700 transition-colors min-h-[40px] shrink-0 focus-visible:outline-2 focus-visible:outline-[#0B0B0B]"
                        >
                          {copy.tableClear}
                        </button>
                      )}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Footer Totals & Partner Buttons */}
            {activeTab === 'current' && items.length > 0 && (
              <div className="border-t border-black/10 bg-[#FAF9F6] p-4 sm:p-5 space-y-3.5 shrink-0">
                {/* General Order Notes / Delivery Instructions */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="cart-order-notes"
                      className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-neutral-900"
                    >
                      <FileText className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
                      <span>{copy.orderNotesLabel}</span>
                    </label>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[10px] font-medium text-neutral-500 tabular-nums">
                        {orderNotes.length > 0
                          ? `${orderNotes.length}/240`
                          : copy.orderNotesOptional}
                      </span>
                      {orderNotes && (
                        <button
                          type="button"
                          onClick={() => onOrderNotesChange('')}
                          className="text-[10px] font-bold uppercase tracking-wider text-neutral-500 hover:text-neutral-950 underline focus-visible:outline-2 focus-visible:outline-[#0B0B0B] rounded"
                        >
                          {copy.orderNotesClear}
                        </button>
                      )}
                    </div>
                  </div>
                  <textarea
                    id="cart-order-notes"
                    rows={2}
                    maxLength={240}
                    value={orderNotes}
                    onChange={(e) => onOrderNotesChange(e.target.value)}
                    placeholder={copy.orderNotesPlaceholder}
                    className="w-full px-3 py-2 rounded-lg border border-black/15 bg-white text-neutral-950 placeholder:text-neutral-400 text-xs leading-snug resize-none focus:outline-none focus:border-[#0B0B0B] transition-colors"
                  />
                </div>

                <div className="space-y-1.5 text-sm">
                  <div className="flex items-center justify-between text-neutral-600">
                    <span>{copy.cartSubtotal}</span>
                    <span className="tabular-nums font-medium text-neutral-900">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-neutral-600">
                    <span>{copy.cartTaxLabel}</span>
                    <span className="tabular-nums font-medium text-neutral-900">
                      ${tax.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-black/10 font-display text-xl font-bold uppercase text-[#0B0B0B]">
                    <span>{copy.cartTotal}</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href={RESTAURANT_INFO.doordashUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onRecordOrder('DoorDash')}
                    className="inline-flex items-center justify-center gap-2 bg-[#0B0B0B] hover:bg-neutral-800 active:scale-[0.99] text-white font-display text-sm font-bold uppercase tracking-wider px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>{copy.orderDoorDash}</span>
                    <ExternalLink className="w-4 h-4 text-[#F5B81D] shrink-0" aria-hidden="true" />
                  </a>
                  <a
                    href={RESTAURANT_INFO.ubereatsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => onRecordOrder('UberEats')}
                    className="inline-flex items-center justify-center gap-2 bg-[#F5B81D] hover:bg-[#eab015] active:scale-[0.99] text-[#0B0B0B] font-display text-sm font-bold uppercase tracking-wider px-4 py-3 rounded-lg transition-colors min-h-[44px]"
                  >
                    <span>{copy.orderUberEats}</span>
                    <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
