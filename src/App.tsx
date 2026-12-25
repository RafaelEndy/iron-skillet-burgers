/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { Hero } from './components/Hero';
import { ItemDetailModal } from './components/ItemDetailModal';
import { LocationFooter } from './components/LocationFooter';
import { MenuSection } from './components/MenuSection';
import { Navbar } from './components/Navbar';
import { PillarsStrip } from './components/PillarsStrip';
import { PromoStorySection } from './components/PromoStorySection';
import { ReviewsSection } from './components/ReviewsSection';
import {
  UI_COPY,
  type CartItem,
  type Language,
  type MenuCategory,
  type MenuItem,
  type RecentOrder,
} from './data/menuData';

const TABLE_STORAGE_KEY = 'iron_skillet_table_number';
const CART_STORAGE_KEY = 'iron_skillet_cart';
const FAVORITES_STORAGE_KEY = 'iron_skillet_favorites';
const ORDER_NOTES_STORAGE_KEY = 'iron_skillet_order_notes';
const RECENT_ORDERS_STORAGE_KEY = 'iron_skillet_recent_orders';
const AUSTIN_TAX_RATE = 0.0825;

function sanitizeTableNumber(raw: string): string {
  return raw.replace(/[^a-zA-Z0-9-]/g, '').toUpperCase().slice(0, 8);
}

function getInitialTableNumber(): string {
  if (typeof window === 'undefined') return '';
  try {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get('table');
    if (fromUrl) {
      const cleaned = sanitizeTableNumber(fromUrl);
      if (cleaned) return cleaned;
    }
    const saved = window.localStorage.getItem(TABLE_STORAGE_KEY);
    return saved ? sanitizeTableNumber(saved) : '';
  } catch {
    return '';
  }
}

function getInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function getInitialFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(FAVORITES_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((id): id is string => typeof id === 'string')
      : [];
  } catch {
    return [];
  }
}

function getInitialOrderNotes(): string {
  if (typeof window === 'undefined') return '';
  try {
    return (window.localStorage.getItem(ORDER_NOTES_STORAGE_KEY) ?? '').slice(0, 240);
  } catch {
    return '';
  }
}

function getInitialRecentOrders(): RecentOrder[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_ORDERS_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter(
          (entry): entry is RecentOrder =>
            Boolean(entry) &&
            typeof entry.id === 'string' &&
            typeof entry.createdAt === 'string' &&
            Array.isArray(entry.items) &&
            entry.items.length > 0
        )
      : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const [tableNumber, setTableNumber] = useState<string>(getInitialTableNumber);
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({});
  const [cartItems, setCartItems] = useState<CartItem[]>(getInitialCart);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(getInitialFavorites);
  const [orderNotes, setOrderNotes] = useState<string>(getInitialOrderNotes);
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>(getInitialRecentOrders);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toastLabel, setToastLabel] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const copy = UI_COPY[language];

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    try {
      if (tableNumber) {
        window.localStorage.setItem(TABLE_STORAGE_KEY, tableNumber);
      } else {
        window.localStorage.removeItem(TABLE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [tableNumber]);

  useEffect(() => {
    try {
      if (cartItems.length > 0) {
        window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
      } else {
        window.localStorage.removeItem(CART_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      if (favoriteIds.length > 0) {
        window.localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
      } else {
        window.localStorage.removeItem(FAVORITES_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [favoriteIds]);

  useEffect(() => {
    try {
      if (orderNotes.trim()) {
        window.localStorage.setItem(ORDER_NOTES_STORAGE_KEY, orderNotes);
      } else {
        window.localStorage.removeItem(ORDER_NOTES_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [orderNotes]);

  useEffect(() => {
    try {
      if (recentOrders.length > 0) {
        window.localStorage.setItem(
          RECENT_ORDERS_STORAGE_KEY,
          JSON.stringify(recentOrders)
        );
      } else {
        window.localStorage.removeItem(RECENT_ORDERS_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors in restricted browsing contexts
    }
  }, [recentOrders]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleTableNumberChange = useCallback((next: string) => {
    setTableNumber(sanitizeTableNumber(next));
  }, []);

  const handleSelectVariant = useCallback((itemId: string, variant: string) => {
    setSelectedVariants((prev) => ({ ...prev, [itemId]: variant }));
  }, []);

  const handleSelectSize = useCallback((itemId: string, sizeId: string) => {
    setSelectedSizes((prev) => ({ ...prev, [itemId]: sizeId }));
  }, []);

  const handleToggleFavorite = useCallback((itemId: string) => {
    setFavoriteIds((prev) =>
      prev.includes(itemId) ? prev.filter((id) => id !== itemId) : [...prev, itemId]
    );
  }, []);

  const handleAddToCart = useCallback(
    (incoming: Omit<CartItem, 'quantity'>) => {
      setCartItems((prev) => {
        const existingIndex = prev.findIndex((i) => i.cartItemId === incoming.cartItemId);
        if (existingIndex >= 0) {
          return prev.map((entry, idx) =>
            idx === existingIndex ? { ...entry, quantity: entry.quantity + 1 } : entry
          );
        }
        return [...prev, { ...incoming, quantity: 1 }];
      });

      const itemName = language === 'es' ? incoming.nameEs : incoming.name;
      setToastLabel(`${UI_COPY[language].addedToOrderToast}: ${itemName}`);
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToastLabel(null);
      }, 2400);
    },
    [language]
  );

  const handleUpdateQuantity = useCallback((cartItemId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.cartItemId === cartItemId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((cartItemId: string) => {
    setCartItems((prev) => prev.filter((entry) => entry.cartItemId !== cartItemId));
  }, []);

  const handleOrderNotesChange = useCallback((next: string) => {
    setOrderNotes(next.slice(0, 240));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
    setOrderNotes('');
  }, []);

  const showToast = useCallback((message: string) => {
    setToastLabel(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastLabel(null);
    }, 2400);
  }, []);

  const handleRecordOrder = useCallback(
    (provider: 'DoorDash' | 'UberEats') => {
      if (cartItems.length === 0) return;
      const subtotal = cartItems.reduce(
        (sum, item) => sum + item.unitPrice * item.quantity,
        0
      );
      const tax = subtotal * AUSTIN_TAX_RATE;
      const total = subtotal + tax;
      const snapshot: RecentOrder = {
        id: `ord-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: new Date().toISOString(),
        provider,
        items: cartItems.map((entry) => ({
          ...entry,
          addOns: entry.addOns.map((a) => ({ ...a })),
        })),
        subtotal,
        tax,
        total,
        tableNumber: tableNumber || undefined,
        orderNotes: orderNotes.trim() || undefined,
      };
      setRecentOrders((prev) => [snapshot, ...prev].slice(0, 10));
      showToast(UI_COPY[language].recentOrderSavedToast);
    },
    [cartItems, tableNumber, orderNotes, language, showToast]
  );

  const handleReorder = useCallback(
    (order: RecentOrder) => {
      setCartItems((prev) => {
        const next = prev.map((entry) => ({ ...entry }));
        for (const oldItem of order.items) {
          const existingIndex = next.findIndex(
            (entry) => entry.cartItemId === oldItem.cartItemId
          );
          if (existingIndex >= 0) {
            next[existingIndex] = {
              ...next[existingIndex],
              quantity: next[existingIndex].quantity + oldItem.quantity,
            };
          } else {
            next.push({
              ...oldItem,
              addOns: oldItem.addOns.map((a) => ({ ...a })),
            });
          }
        }
        return next;
      });
      if (!tableNumber && order.tableNumber) {
        setTableNumber(sanitizeTableNumber(order.tableNumber));
      }
      if (!orderNotes.trim() && order.orderNotes) {
        setOrderNotes(order.orderNotes.slice(0, 240));
      }
      showToast(UI_COPY[language].recentReorderedToast);
    },
    [tableNumber, orderNotes, language, showToast]
  );

  const handleDeleteRecentOrder = useCallback((orderId: string) => {
    setRecentOrders((prev) => prev.filter((order) => order.id !== orderId));
  }, []);

  const handleClearRecentOrders = useCallback(() => {
    setRecentOrders([]);
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );
  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [cartItems]
  );

  const handleBrowseCombos = () => {
    setActiveCategory('Meal Combos');
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#0B0B0B]">
        <Navbar
          language={language}
          onLanguageChange={setLanguage}
          cartCount={cartCount}
          cartSubtotal={cartSubtotal}
          onOpenCart={() => setIsCartOpen(true)}
        />
        <main className={`flex-1 ${cartCount > 0 ? 'pb-20 md:pb-0' : ''}`}>
          <Hero language={language} />
          <PillarsStrip language={language} />
          <MenuSection
            language={language}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
            selectedVariants={selectedVariants}
            onSelectVariant={handleSelectVariant}
            selectedSizes={selectedSizes}
            onSelectSize={handleSelectSize}
            favoriteIds={favoriteIds}
            onToggleFavorite={handleToggleFavorite}
            onSelectItem={setSelectedItem}
          />
          <PromoStorySection
            language={language}
            onBrowseCombos={handleBrowseCombos}
          />
          <ReviewsSection language={language} />
        </main>
        <LocationFooter language={language} />

        {/* Mobile Floating Cart Bar */}
        <AnimatePresence>
          {cartCount > 0 && !selectedItem && !isCartOpen && (
            <motion.div
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-4 left-4 right-4 z-40 md:hidden"
            >
              <button
                type="button"
                onClick={() => setIsCartOpen(true)}
                className="w-full flex items-center justify-between gap-3 bg-[#0B0B0B] text-white border border-[#F5B81D]/60 shadow-[0_10px_30px_rgba(0,0,0,0.4)] rounded-xl px-4 py-3 min-h-[52px] active:scale-[0.99] transition-transform"
              >
                <span className="flex items-center gap-2.5">
                  <span className="inline-flex items-center justify-center min-w-[26px] h-6 px-1.5 rounded-full bg-[#F5B81D] text-[#0B0B0B] font-display text-sm font-bold tabular-nums">
                    {cartCount}
                  </span>
                  <span className="font-display text-base font-bold uppercase tracking-wider">
                    {copy.cartViewOrder}
                  </span>
                </span>
                <span className="flex items-center gap-2 font-display text-base font-bold text-[#F5B81D] tabular-nums">
                  <span>${cartSubtotal.toFixed(2)}</span>
                  <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Lightweight Add-to-Order Confirmation Toast */}
        <AnimatePresence>
          {toastLabel && !isCartOpen && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ y: 12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 12, opacity: 0 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="fixed bottom-20 md:bottom-6 left-1/2 -translate-x-1/2 z-50 max-w-[92vw] inline-flex items-center gap-2 bg-[#0B0B0B] text-white border border-[#F5B81D]/70 px-4 py-2.5 rounded-xl shadow-xl text-xs sm:text-sm font-semibold whitespace-nowrap"
            >
              <Check className="w-4 h-4 text-[#F5B81D] shrink-0" aria-hidden="true" />
              <span className="truncate">{toastLabel}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <ItemDetailModal
          item={selectedItem}
          language={language}
          selectedVariant={
            selectedItem
              ? selectedVariants[selectedItem.id] ?? selectedItem.variants?.[0]
              : undefined
          }
          onSelectVariant={
            selectedItem
              ? (variant) => handleSelectVariant(selectedItem.id, variant)
              : () => {}
          }
          selectedSizeId={
            selectedItem
              ? selectedSizes[selectedItem.id] ??
                selectedItem.defaultSizeId ??
                selectedItem.sizes?.[0]?.id
              : undefined
          }
          onSelectSize={
            selectedItem
              ? (sizeId) => handleSelectSize(selectedItem.id, sizeId)
              : () => {}
          }
          tableNumber={tableNumber}
          onTableNumberChange={handleTableNumberChange}
          onAddToCart={handleAddToCart}
          onClose={() => setSelectedItem(null)}
        />

        <CartDrawer
          isOpen={isCartOpen}
          items={cartItems}
          recentOrders={recentOrders}
          language={language}
          tableNumber={tableNumber}
          onTableNumberChange={handleTableNumberChange}
          orderNotes={orderNotes}
          onOrderNotesChange={handleOrderNotesChange}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onRecordOrder={handleRecordOrder}
          onReorder={handleReorder}
          onDeleteRecentOrder={handleDeleteRecentOrder}
          onClearRecentOrders={handleClearRecentOrders}
          onClose={() => setIsCartOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
