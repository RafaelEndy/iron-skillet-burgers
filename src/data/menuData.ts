export type Language = 'en' | 'es';

export type MenuCategory =
  | 'All'
  | 'Favorites'
  | 'Signature Burgers'
  | 'Meal Combos'
  | 'Sides & Fries'
  | 'Drinks & Cocktails';

export type CardGraphicType =
  | 'pack'
  | 'rings'
  | 'shake-vanilla'
  | 'shake-chocolate'
  | 'soda';

export interface MenuAddOn {
  id: string;
  label: string;
  labelEs: string;
  price: number;
}

export type FeaturedBadge = 'most-popular' | 'chefs-choice';

export interface SizeOption {
  id: string;
  label: string;
  labelEs: string;
  shortLabel: string;
  container: 'can' | 'bottle';
  basePrice: number;
  scale: number;
}

export interface VariantMeta {
  tier?: 'imported' | 'domestic';
  priceDelta: number;
  bottleImage: string;
  canImage: string;
  canMatchesBrand: boolean;
}

export interface MenuItem {
  id: string;
  name: string;
  nameEs: string;
  category: Exclude<MenuCategory, 'All' | 'Favorites'>;
  price: number;
  ingredients: string;
  ingredientsEs: string;
  fullDescription: string;
  fullDescriptionEs: string;
  featuredBadge?: FeaturedBadge;
  tag?: string;
  tagEs?: string;
  allergens: string;
  allergensEs: string;
  calories: string;
  image?: string;
  graphic?: CardGraphicType;
  variantLabel?: string;
  variantLabelEs?: string;
  variants?: string[];
  variantMeta?: Record<string, VariantMeta>;
  sizeLabel?: string;
  sizeLabelEs?: string;
  sizes?: SizeOption[];
  defaultSizeId?: string;
  beverageLabel?: string;
  beverageLabelEs?: string;
  beverageChoices?: string[];
  addOns?: MenuAddOn[];
}

export interface CartItem {
  cartItemId: string;
  itemId: string;
  name: string;
  nameEs: string;
  image?: string;
  unitPrice: number;
  quantity: number;
  variant?: string;
  sizeLabel?: string;
  sizeLabelEs?: string;
  beverage?: string;
  beverageSize?: '22oz' | '32oz';
  addOns: Array<{ id: string; label: string; labelEs: string; price: number }>;
  specialInstructions?: string;
}

export interface RecentOrder {
  id: string;
  createdAt: string;
  provider: 'DoorDash' | 'UberEats';
  items: CartItem[];
  subtotal: number;
  tax: number;
  total: number;
  tableNumber?: string;
  orderNotes?: string;
}

export interface CustomerReview {
  id: string;
  name: string;
  meta: { en: string; es: string };
  quote: { en: string; es: string };
  rating: number;
}

export function resolveItemSize(
  item: MenuItem,
  sizeId?: string
): SizeOption | undefined {
  if (!item.sizes || item.sizes.length === 0) return undefined;
  return (
    item.sizes.find((s) => s.id === sizeId) ??
    item.sizes.find((s) => s.id === item.defaultSizeId) ??
    item.sizes[0]
  );
}

export function resolveItemPrice(
  item: MenuItem,
  variant?: string,
  sizeId?: string
): number {
  const size = resolveItemSize(item, sizeId);
  if (!size) return item.price;
  const activeVariant = variant ?? item.variants?.[0];
  const meta = activeVariant ? item.variantMeta?.[activeVariant] : undefined;
  return size.basePrice + (meta?.priceDelta ?? 0);
}

export function resolveItemImage(
  item: MenuItem,
  variant?: string,
  sizeId?: string
): string | undefined {
  const activeVariant = variant ?? item.variants?.[0];
  const meta = activeVariant ? item.variantMeta?.[activeVariant] : undefined;
  if (!meta) return item.image;
  const size = resolveItemSize(item, sizeId);
  if (size?.container === 'can') {
    return meta.canImage;
  }
  return meta.bottleImage;
}

export function resolveItemTierLabel(
  item: MenuItem,
  variant: string | undefined,
  language: Language
): string | undefined {
  const activeVariant = variant ?? item.variants?.[0];
  const meta = activeVariant ? item.variantMeta?.[activeVariant] : undefined;
  if (!meta?.tier) return undefined;
  if (meta.tier === 'imported') {
    return language === 'es' ? 'Importada' : 'Imported';
  }
  return language === 'es' ? 'Nacional' : 'Domestic';
}

export const FEATURED_BADGE_LABELS: Record<FeaturedBadge, Record<Language, string>> = {
  'most-popular': { en: 'Most Popular', es: 'Más Popular' },
  'chefs-choice': { en: "Chef's Choice", es: 'Selección del Chef' },
};

export const CATEGORY_LABELS: Record<MenuCategory, Record<Language, string>> = {
  All: { en: 'All', es: 'Todo' },
  Favorites: { en: 'Favorites', es: 'Favoritos' },
  'Signature Burgers': { en: 'Signature Burgers', es: 'Hamburguesas' },
  'Meal Combos': { en: 'Meal Combos', es: 'Combos' },
  'Sides & Fries': { en: 'Sides & Fries', es: 'Papas y Extras' },
  'Drinks & Cocktails': { en: 'Drinks & Cocktails', es: 'Bebidas y Cócteles' },
};

export const UI_COPY: Record<
  Language,
  {
    navMenu: string;
    navCombos: string;
    navLocation: string;
    navCta: string;
    heroHeadlineLead: string;
    heroHeadlineAccent: string;
    heroSubtitle: string;
    heroBrowse: string;
    heroDirections: string;
    heroReviews: string;
    menuKicker: string;
    menuFullTitle: string;
    menuHintPrefix: string;
    menuHintSuffix: string;
    allergensLabel: string;
    customizeLabel: string;
    orderAheadBtn: string;
    serverCardBtn: string;
    choosePartnerLabel: string;
    cancel: string;
    orderDoorDash: string;
    orderUberEats: string;
    serverCardBadge: string;
    selectedCustomizations: string;
    serverCardNote: string;
    callCounter: string;
    backToDetails: string;
    tableLabel: string;
    tableOptional: string;
    tablePlaceholder: string;
    tableSaved: string;
    tableClear: string;
    tableDisplayPrefix: string;
    tableUnset: string;
    drink22ozIncluded: string;
    drink32ozSelected: string;
    specialInstructionsLabel: string;
    specialInstructionsOptional: string;
    specialInstructionsPlaceholder: string;
    addToOrderPrefix: string;
    addedToOrderToast: string;
    cartButtonLabel: string;
    cartTitle: string;
    cartEmptyTitle: string;
    cartEmptySubtitle: string;
    cartBrowseMenu: string;
    cartSubtotal: string;
    cartTaxLabel: string;
    cartTotal: string;
    cartRemove: string;
    cartClearAll: string;
    cartItemsSingular: string;
    cartItemsPlural: string;
    cartViewOrder: string;
    orderNotesLabel: string;
    orderNotesOptional: string;
    orderNotesPlaceholder: string;
    orderNotesClear: string;
    cartTabCurrent: string;
    cartTabRecent: string;
    recentEmptyTitle: string;
    recentEmptySubtitle: string;
    recentReorderBtn: string;
    recentClearHistory: string;
    recentOrderSavedToast: string;
    recentReorderedToast: string;
    reviewsKicker: string;
    reviewsTitle: string;
    reviewsSummaryCount: string;
    favoritesEmptyTitle: string;
    favoritesEmptySubtitle: string;
    favoritesBrowseAll: string;
    promoKicker: string;
    promoLead: string;
    promoAccent: string;
    promoDesc: string;
    promoBtn: string;
    storyKicker: string;
    storyTitle: string;
    storyBody: string;
    storyBtn: string;
    locationKicker: string;
    locationTitle: string;
    locationNote: string;
    callPrefix: string;
    directionsBtn: string;
    hoursTitle: string;
    openNowPrefix: string;
    closedPrefix: string;
    openDailyFallback: string;
  }
> = {
  en: {
    navMenu: 'Menu',
    navCombos: 'Combos',
    navLocation: 'Location',
    navCta: 'Order / Menu',
    heroHeadlineLead: 'SMASH BURGERS',
    heroHeadlineAccent: 'DONE RIGHT',
    heroSubtitle:
      '100% fresh Angus beef, hand-cut fries, and thick shakes made to order in Austin, TX.',
    heroBrowse: 'Browse Menu',
    heroDirections: 'Get Directions',
    heroReviews: '1,400+ Reviews on Google',
    menuKicker: 'Made To Order · Table & Pickup Menu',
    menuFullTitle: 'THE FULL SKILLET MENU',
    menuHintPrefix: 'Tap',
    menuHintSuffix: 'on any item for ingredients, add-ons, or server view.',
    allergensLabel: 'Allergens',
    customizeLabel: 'Customize Your Order',
    orderAheadBtn: 'Order Ahead (DoorDash / UberEats)',
    serverCardBtn: 'Show to Server / Call Counter',
    choosePartnerLabel: 'Choose Delivery / Pickup Partner',
    cancel: 'Cancel',
    orderDoorDash: 'Order on DoorDash',
    orderUberEats: 'Order on UberEats',
    serverCardBadge: 'In-Store Table Order Card',
    selectedCustomizations: 'Selected Customizations',
    serverCardNote:
      'Show this screen to your server or tap below to call the counter for pickup.',
    callCounter: 'Call Counter',
    backToDetails: 'Back to Details',
    tableLabel: 'Table Number',
    tableOptional: 'Optional · Dine-In QR',
    tablePlaceholder: 'e.g. 12 or P4',
    tableSaved: 'Saved on this device',
    tableClear: 'Clear',
    tableDisplayPrefix: 'Table',
    tableUnset: 'No table set',
    drink22ozIncluded: '22oz Included',
    drink32ozSelected: '32oz Selected',
    specialInstructionsLabel: 'Special Instructions',
    specialInstructionsOptional: 'Optional',
    specialInstructionsPlaceholder:
      'Any allergies or special requests? (e.g., no pickles, sauce on the side, light ice)',
    addToOrderPrefix: 'Add to Order',
    addedToOrderToast: 'Added to your order',
    cartButtonLabel: 'Order Bag',
    cartTitle: 'Your Order',
    cartEmptyTitle: 'Your order bag is empty',
    cartEmptySubtitle: 'Tap any burger, combo, or cold drink to start building your order.',
    cartBrowseMenu: 'Browse Menu',
    cartSubtotal: 'Subtotal',
    cartTaxLabel: 'Estimated Tax (8.25% Austin, TX)',
    cartTotal: 'Total',
    cartRemove: 'Remove',
    cartClearAll: 'Clear Order',
    cartItemsSingular: 'item',
    cartItemsPlural: 'items',
    cartViewOrder: 'View Order',
    orderNotesLabel: 'Order Notes / Delivery Instructions',
    orderNotesOptional: 'Optional',
    orderNotesPlaceholder: 'e.g., extra napkins, gate code #402, leave at front door',
    orderNotesClear: 'Clear',
    cartTabCurrent: 'Current Order',
    cartTabRecent: 'Recent Orders',
    recentEmptyTitle: 'No recent orders yet',
    recentEmptySubtitle:
      'Orders placed through DoorDash or UberEats are saved here so you can re-order in one tap.',
    recentReorderBtn: 'Reorder',
    recentClearHistory: 'Clear History',
    recentOrderSavedToast: 'Saved to Recent Orders',
    recentReorderedToast: 'Previous order added to your bag',
    reviewsKicker: 'Austin Favorites · Verified Guests',
    reviewsTitle: 'WHAT LOCALS SAY',
    reviewsSummaryCount: '1,240+ Google Reviews',
    favoritesEmptyTitle: 'No favorites saved yet',
    favoritesEmptySubtitle:
      'Tap the heart icon on any burger, combo, or drink to save it here for quick re-ordering.',
    favoritesBrowseAll: 'Browse Full Menu',
    promoKicker: 'Combo Upgrade',
    promoLead: 'Make It A',
    promoAccent: 'MEAL!',
    promoDesc: 'Add fresh hand-cut fries & a 22oz fountain drink to any burger for just',
    promoBtn: 'View Meal Combos',
    storyKicker: 'South Congress · Austin, TX',
    storyTitle: 'BURGERS BUILT ON PASSION',
    storyBody:
      'We started on South Congress with a simple standard: sear 100% fresh Angus beef hard on seasoned cast iron, hand-cut every fry each morning, and serve honest food fast.',
    storyBtn: 'Visit Us in Austin',
    locationKicker: 'Find Us In Austin',
    locationTitle: 'VISIT IRON SKILLET BURGERS',
    locationNote: 'Free patio parking behind the building · Walk-up counter & QR table service',
    callPrefix: 'Call',
    directionsBtn: 'Google Maps Directions',
    hoursTitle: 'Opening Hours (CT)',
    openNowPrefix: 'Open Now · Closes',
    closedPrefix: 'Closed · Opens 11:00 AM',
    openDailyFallback: 'Open Daily · 11:00 AM',
  },
  es: {
    navMenu: 'Menú',
    navCombos: 'Combos',
    navLocation: 'Ubicación',
    navCta: 'Pedir / Menú',
    heroHeadlineLead: 'SMASH BURGERS',
    heroHeadlineAccent: 'BIEN HECHAS',
    heroSubtitle:
      'Carne Angus 100% fresca, papas cortadas a mano y malteadas espesas preparadas al momento en Austin, TX.',
    heroBrowse: 'Ver Menú',
    heroDirections: 'Cómo Llegar',
    heroReviews: '1,400+ Reseñas en Google',
    menuKicker: 'Preparado Al Momento · Menú de Mesa y Para Llevar',
    menuFullTitle: 'MENÚ COMPLETO IRON SKILLET',
    menuHintPrefix: 'Toca',
    menuHintSuffix: 'en cualquier platillo para ingredientes, extras o vista de mesero.',
    allergensLabel: 'Alérgenos',
    customizeLabel: 'Personaliza Tu Orden',
    orderAheadBtn: 'Pedir Antes (DoorDash / UberEats)',
    serverCardBtn: 'Mostrar al Mesero / Llamar',
    choosePartnerLabel: 'Elige Plataforma de Entrega o Recolección',
    cancel: 'Cancelar',
    orderDoorDash: 'Pedir en DoorDash',
    orderUberEats: 'Pedir en UberEats',
    serverCardBadge: 'Tarjeta de Orden en Mesa',
    selectedCustomizations: 'Extras Seleccionados',
    serverCardNote:
      'Muestra esta pantalla a tu mesero o toca abajo para llamar al mostrador.',
    callCounter: 'Llamar al Mostrador',
    backToDetails: 'Volver al Detalle',
    tableLabel: 'Número de Mesa',
    tableOptional: 'Opcional · QR en Mesa',
    tablePlaceholder: 'ej. 12 o P4',
    tableSaved: 'Guardado en este dispositivo',
    tableClear: 'Borrar',
    tableDisplayPrefix: 'Mesa',
    tableUnset: 'Sin mesa asignada',
    drink22ozIncluded: '22oz Incluida',
    drink32ozSelected: '32oz Seleccionada',
    specialInstructionsLabel: 'Instrucciones Especiales',
    specialInstructionsOptional: 'Opcional',
    specialInstructionsPlaceholder:
      '¿Alguna alergia o petición especial? (ej., sin pepinillos, salsa aparte, poco hielo)',
    addToOrderPrefix: 'Agregar a la Orden',
    addedToOrderToast: 'Agregado a tu orden',
    cartButtonLabel: 'Tu Orden',
    cartTitle: 'Tu Orden',
    cartEmptyTitle: 'Tu bolsa está vacía',
    cartEmptySubtitle: 'Toca cualquier hamburguesa, combo o bebida para empezar tu orden.',
    cartBrowseMenu: 'Ver Menú',
    cartSubtotal: 'Subtotal',
    cartTaxLabel: 'Impuesto Estimado (8.25% Austin, TX)',
    cartTotal: 'Total',
    cartRemove: 'Eliminar',
    cartClearAll: 'Vaciar Orden',
    cartItemsSingular: 'artículo',
    cartItemsPlural: 'artículos',
    cartViewOrder: 'Ver Orden',
    orderNotesLabel: 'Notas del Pedido / Entrega',
    orderNotesOptional: 'Opcional',
    orderNotesPlaceholder: 'ej., servilletas extra, código de portón #402, dejar en puerta',
    orderNotesClear: 'Borrar',
    cartTabCurrent: 'Orden Actual',
    cartTabRecent: 'Recientes',
    recentEmptyTitle: 'Aún no tienes pedidos recientes',
    recentEmptySubtitle:
      'Los pedidos realizados en DoorDash o UberEats se guardan aquí para volver a pedir en un toque.',
    recentReorderBtn: 'Volver a Pedir',
    recentClearHistory: 'Borrar Historial',
    recentOrderSavedToast: 'Guardado en Pedidos Recientes',
    recentReorderedToast: 'Pedido anterior agregado a tu bolsa',
    reviewsKicker: 'Favoritos de Austin · Reseñas Reales',
    reviewsTitle: 'LO QUE DICEN NUESTROS CLIENTES',
    reviewsSummaryCount: '1,240+ Reseñas en Google',
    favoritesEmptyTitle: 'Aún no tienes favoritos guardados',
    favoritesEmptySubtitle:
      'Toca el corazón en cualquier hamburguesa, combo o bebida para guardarla aquí y pedirla rápido.',
    favoritesBrowseAll: 'Ver Menú Completo',
    promoKicker: 'Mejora Tu Combo',
    promoLead: '¡Hazlo',
    promoAccent: 'COMBO!',
    promoDesc: 'Agrega papas frescas cortadas a mano y bebida de 22oz a cualquier hamburguesa por solo',
    promoBtn: 'Ver Combos',
    storyKicker: 'South Congress · Austin, TX',
    storyTitle: 'HAMBURGUESAS CON PASIÓN',
    storyBody:
      'Empezamos en South Congress con una regla simple: sellar carne Angus 100% fresca en plancha de hierro, cortar papas frescas cada mañana y servir comida honesta al instante.',
    storyBtn: 'Visítanos en Austin',
    locationKicker: 'Encuéntranos en Austin',
    locationTitle: 'VISITA IRON SKILLET BURGERS',
    locationNote: 'Estacionamiento gratis atrás del local · Servicio en mostrador y QR en mesa',
    callPrefix: 'Llamar',
    directionsBtn: 'Abrir en Google Maps',
    hoursTitle: 'Horario (Hora Centro)',
    openNowPrefix: 'Abierto Ahora · Cierra',
    closedPrefix: 'Cerrado · Abre 11:00 AM',
    openDailyFallback: 'Abierto Todos los Días · 11:00 AM',
  },
};

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'rev-1',
    name: 'Tyler M.',
    meta: { en: 'South Congress · Local Guide', es: 'South Congress · Guía Local' },
    rating: 5,
    quote: {
      en: 'Best crispy-edge smash burgers in Austin. The fries actually stay crunchy and the service is crazy fast even on a Friday night.',
      es: 'Las mejores smash burgers con bordes crujientes en Austin. Las papas llegan súper crocantes y el servicio es rapidísimo incluso los viernes.',
    },
  },
  {
    id: 'rev-2',
    name: 'Hannah R.',
    meta: { en: 'Austin, TX · Dine-In Guest', es: 'Austin, TX · Visita en Mesa' },
    rating: 5,
    quote: {
      en: 'Stopped in for a Classic Smash Combo and an ice-cold beer. Everything came out piping hot in under ten minutes—easy weeknight favorite.',
      es: 'Pasamos por un Combo Clásico Smash y una cerveza bien helada. Todo salió caliente en menos de diez minutos—nuestro favorito entre semana.',
    },
  },
  {
    id: 'rev-3',
    name: 'Carlos G.',
    meta: { en: 'Barton Hills · Repeat Customer', es: 'Barton Hills · Cliente Frecuente' },
    rating: 5,
    quote: {
      en: 'Grabbed the South Congress 4-Pack for game night. Generous portions, cold drinks, and the jalapeno burger has just the right kick.',
      es: 'Pedimos el Paquete Familiar de 4 para el partido. Porciones generosas, bebidas heladas y la hamburguesa con jalapeño tiene el toque perfecto.',
    },
  },
];

export const RESTAURANT_INFO = {
  name: 'Iron Skillet Burgers',
  shortCity: 'Austin, TX',
  neighborhood: 'South Congress',
  address: '1842 S Congress Ave, Austin, TX 78704',
  phoneDisplay: '(512) 555-0194',
  phoneHref: 'tel:+15125550194',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=1842+S+Congress+Ave+Austin+TX+78704',
  doordashUrl: 'https://www.doordash.com/',
  ubereatsUrl: 'https://www.ubereats.com/',
  rating: '4.9',
  reviewCount: '1,400+ Reviews',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  'All',
  'Favorites',
  'Signature Burgers',
  'Meal Combos',
  'Sides & Fries',
  'Drinks & Cocktails',
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: 'iron-classic-smash',
    name: 'Iron Classic Smash',
    nameEs: 'Clásica Iron Smash',
    category: 'Signature Burgers',
    price: 12.99,
    ingredients:
      'Double Angus patties, American cheese, crisp lettuce, tomato, dill pickles, red onion, skillet sauce.',
    ingredientsEs:
      'Doble carne Angus, queso americano, lechuga fresca, tomate, pepinillos, cebolla morada y salsa de la casa.',
    fullDescription:
      'Two 100% fresh never-frozen Certified Angus beef patties smashed thin on a 450°F cast-iron skillet for crispy caramelized edges, layered with melted American cheese, crisp green leaf lettuce, ripe tomato, house dill pickles, shaved red onion, and tangy skillet sauce on a butter-toasted sesame brioche bun.',
    fullDescriptionEs:
      'Dos carnes 100% frescas Certified Angus selladas en plancha de hierro a 450°F con bordes crujientes, queso americano fundido, lechuga fresca, tomate maduro, pepinillos de la casa, cebolla morada y salsa skillet en pan brioche tostado con ajonjolí.',
    featuredBadge: 'most-popular',
    tag: 'Double Angus',
    tagEs: 'Doble Angus',
    allergens: 'Wheat, Dairy, Egg, Sesame',
    allergensEs: 'Trigo, Lácteos, Huevo, Ajonjolí',
    calories: '780 cal',
    image: '/src/assets/images/card_classic_smash_1795932701356.jpg',
    addOns: [
      {
        id: 'meal-upgrade',
        label: 'Make It A Meal (Hand-Cut Fries + Drink)',
        labelEs: 'Hazlo Combo (Papas Cortadas a Mano + Bebida)',
        price: 3.99,
      },
      {
        id: 'extra-patty',
        label: 'Add Extra Angus Smash Patty',
        labelEs: 'Agregar Carne Angus Extra',
        price: 3.5,
      },
      {
        id: 'smoked-bacon',
        label: 'Add Applewood Smoked Bacon',
        labelEs: 'Agregar Tocino Ahumado',
        price: 2.25,
      },
    ],
  },
  {
    id: 'smokehouse-bbq-bacon',
    name: 'Smokehouse BBQ Bacon',
    nameEs: 'Ahumada BBQ con Tocino',
    category: 'Signature Burgers',
    price: 14.99,
    ingredients:
      'Aged cheddar, applewood bacon, crispy fried onion strings, hickory BBQ glaze, toasted brioche.',
    ingredientsEs:
      'Queso cheddar añejo, tocino ahumado, tiras de cebolla crujientes, salsa BBQ ahumada y pan brioche.',
    fullDescription:
      'Double Angus smash patties topped with sharp aged cheddar, thick-cut applewood smoked bacon, crunch-fried buttermilk onion strings, crisp lettuce, vine-ripened tomato, and house-simmered Texas hickory BBQ glaze.',
    fullDescriptionEs:
      'Doble carne Angus smash con queso cheddar añejo, tocino grueso ahumado, aros de cebolla crujientes, lechuga fresca, tomate y glaseado BBQ estilo Texas preparado en casa.',
    featuredBadge: 'most-popular',
    tag: 'Smoked Hickory',
    tagEs: 'Ahumada Hickory',
    allergens: 'Wheat, Dairy, Sesame',
    allergensEs: 'Trigo, Lácteos, Ajonjolí',
    calories: '910 cal',
    image: '/src/assets/images/card_bbq_bacon_1795932702612.jpg',
    addOns: [
      {
        id: 'meal-upgrade',
        label: 'Make It A Meal (Hand-Cut Fries + Drink)',
        labelEs: 'Hazlo Combo (Papas Cortadas a Mano + Bebida)',
        price: 3.99,
      },
      {
        id: 'extra-patty',
        label: 'Add Extra Angus Smash Patty',
        labelEs: 'Agregar Carne Angus Extra',
        price: 3.5,
      },
      {
        id: 'jalapenos',
        label: 'Add Fresh Sliced Jalapeños',
        labelEs: 'Agregar Jalapeños Frescos en Rodajas',
        price: 0.95,
      },
    ],
  },
  {
    id: 'austin-heat-jalapeno',
    name: 'Austin Heat Jalapeño',
    nameEs: 'Austin Picante Jalapeño',
    category: 'Signature Burgers',
    price: 13.99,
    ingredients:
      'Pepper jack cheese, fresh sliced jalapeños, smoked bacon, shredded lettuce, chipotle mayo.',
    ingredientsEs:
      'Queso pepper jack, jalapeños frescos, tocino ahumado, lechuga rallada y mayonesa de chipotle.',
    fullDescription:
      'Built for Texas heat lovers: double seared Angus patties blanketed in melted pepper jack cheese, thick-cut bacon, crisp green jalapeño slices, shredded iceberg lettuce, tomato, and house-roasted chipotle mayo.',
    fullDescriptionEs:
      'Para amantes del picante texano: doble carne Angus sellada con queso pepper jack fundido, tocino grueso, rodajas frescas de jalapeño verde, lechuga, tomate y mayonesa de chipotle tatemado.',
    tag: 'Spicy',
    tagEs: 'Picante',
    allergens: 'Wheat, Dairy, Egg, Sesame',
    allergensEs: 'Trigo, Lácteos, Huevo, Ajonjolí',
    calories: '840 cal',
    image: '/src/assets/images/card_jalapeno_heat_1795932702748.jpg',
    addOns: [
      {
        id: 'meal-upgrade',
        label: 'Make It A Meal (Hand-Cut Fries + Drink)',
        labelEs: 'Hazlo Combo (Papas Cortadas a Mano + Bebida)',
        price: 3.99,
      },
      {
        id: 'extra-patty',
        label: 'Add Extra Angus Smash Patty',
        labelEs: 'Agregar Carne Angus Extra',
        price: 3.5,
      },
      {
        id: 'avocado',
        label: 'Add Fresh Sliced Avocado',
        labelEs: 'Agregar Aguacate Fresco',
        price: 1.75,
      },
    ],
  },
  {
    id: 'ironworks-double-bacon',
    name: 'The Ironworks Double',
    nameEs: 'La Doble Ironworks',
    category: 'Signature Burgers',
    price: 15.49,
    ingredients:
      'Double lacy Angus patties, double sharp cheddar, thick-cut bacon, red onion, skillet sauce.',
    ingredientsEs:
      'Doble carne Angus crujiente, doble cheddar fuerte, tocino grueso, cebolla morada y salsa skillet.',
    fullDescription:
      'Our namesake heavy hitter. Two generously seasoned Angus patties with double sharp American-cheddar melt, double smoky bacon, shaved red onion, crisp leaf lettuce, and double skillet sauce.',
    fullDescriptionEs:
      'Nuestra especialidad insignia. Dos carnes Angus bien sazonadas con doble queso cheddar americano, doble tocino ahumado, cebolla morada fileteada, lechuga fresca y doble salsa de la casa.',
    featuredBadge: 'chefs-choice',
    tag: 'House Signature',
    tagEs: 'Especial de la Casa',
    allergens: 'Wheat, Dairy, Egg, Sesame',
    allergensEs: 'Trigo, Lácteos, Huevo, Ajonjolí',
    calories: '960 cal',
    image: '/src/assets/images/hero_iron_burger_1795932701531.jpg',
    addOns: [
      {
        id: 'meal-upgrade',
        label: 'Make It A Meal (Hand-Cut Fries + Drink)',
        labelEs: 'Hazlo Combo (Papas Cortadas a Mano + Bebida)',
        price: 3.99,
      },
      {
        id: 'extra-patty',
        label: 'Make It A Triple Patty',
        labelEs: 'Hacerla Triple Carne',
        price: 3.5,
      },
    ],
  },
  {
    id: 'classic-smash-combo',
    name: 'Classic Smash Meal Combo',
    nameEs: 'Combo Clásico Smash',
    category: 'Meal Combos',
    price: 16.98,
    ingredients:
      'Iron Classic Smash burger, full basket of hand-cut sea-salt fries, and 22oz fountain drink.',
    ingredientsEs:
      'Hamburguesa Clásica Iron Smash, canasta completa de papas con sal de mar y bebida de 22oz.',
    fullDescription:
      'The complete South Congress counter favorite. Includes our Iron Classic Smash double cheeseburger, a generous basket of fresh hand-cut Idaho Russet fries with two dipping sauces, and an ice-cold 22oz craft fountain beverage.',
    fullDescriptionEs:
      'El combo favorito de South Congress. Incluye nuestra hamburguesa doble Clásica Iron Smash, una canasta generosa de papas frescas cortadas a mano con dos salsas y bebida fría de 22oz.',
    featuredBadge: 'most-popular',
    tag: 'Best Value',
    tagEs: 'Mejor Precio',
    allergens: 'Wheat, Dairy, Egg, Sesame',
    allergensEs: 'Trigo, Lácteos, Huevo, Ajonjolí',
    calories: '1,240 cal',
    image: '/src/assets/images/card_meal_combo_1795932702885.jpg',
    beverageLabel: 'Beverage Choice',
    beverageLabelEs: 'Bebida Incluida',
    beverageChoices: ['Coca-Cola', 'Coca-Cola Zero', 'Sprite', 'Fanta Orange', 'Dr Pepper'],
    addOns: [
      {
        id: 'large-soda',
        label: 'Upgrade Drink to Large 32oz Soda',
        labelEs: 'Agrandar Bebida a 32oz',
        price: 1.0,
      },
      {
        id: 'spicy-swap',
        label: 'Swap to Austin Heat Jalapeño Burger',
        labelEs: 'Cambiar a Hamburguesa Austin Jalapeño',
        price: 1.0,
      },
      {
        id: 'extra-cheddar',
        label: 'Extra Cheddar Cheese',
        labelEs: 'Queso Cheddar Extra',
        price: 1.0,
      },
      {
        id: 'smoked-bacon',
        label: 'Smoked Bacon',
        labelEs: 'Tocino Ahumado',
        price: 1.5,
      },
      {
        id: 'fresh-jalapenos',
        label: 'Fresh Sliced Jalapeños',
        labelEs: 'Jalapeños Frescos en Rodajas',
        price: 0.95,
      },
    ],
  },
  {
    id: 'south-congress-pack',
    name: 'South Congress 4-Pack',
    nameEs: 'Paquete Familiar 4 Personas',
    category: 'Meal Combos',
    price: 54.99,
    ingredients:
      '4 Signature Smash Burgers, 4 baskets of hand-cut skillet fries, 4 fountain drinks, 4 house dips.',
    ingredientsEs:
      '4 Hamburguesas Smash a elegir, 4 canastas de papas cortadas a mano, 4 bebidas y 4 salsas.',
    fullDescription:
      'Built for groups, office lunches, and Austin watch parties. Pick any four Signature Burgers paired with four full baskets of crispy hand-cut fries, four 22oz craft sodas, and our house sauce trio.',
    fullDescriptionEs:
      'Ideal para grupos, comidas de oficina o reuniones. Elige cuatro hamburguesas de especialidad acompañadas de cuatro canastas de papas crujientes, cuatro bebidas de 22oz y nuestro trío de salsas.',
    tag: 'Feeds 4',
    tagEs: 'Para 4 Personas',
    allergens: 'Wheat, Dairy, Egg, Sesame',
    allergensEs: 'Trigo, Lácteos, Huevo, Ajonjolí',
    calories: '4,800 cal',
    image: '/src/assets/images/card_four_pack_1797963806050.jpg',
    beverageLabel: 'Beverage Choice',
    beverageLabelEs: 'Bebida Incluida',
    beverageChoices: ['Coca-Cola', 'Coca-Cola Zero', 'Sprite', 'Fanta Orange', 'Dr Pepper'],
    addOns: [
      {
        id: 'large-soda',
        label: 'Upgrade Drink to Large 32oz Soda',
        labelEs: 'Agrandar Bebida a 32oz',
        price: 1.0,
      },
      {
        id: 'extra-cheddar',
        label: 'Extra Cheddar Cheese',
        labelEs: 'Queso Cheddar Extra',
        price: 1.0,
      },
      {
        id: 'smoked-bacon',
        label: 'Smoked Bacon',
        labelEs: 'Tocino Ahumado',
        price: 1.5,
      },
      {
        id: 'fresh-jalapenos',
        label: 'Fresh Sliced Jalapeños',
        labelEs: 'Jalapeños Frescos en Rodajas',
        price: 0.95,
      },
      {
        id: 'extra-fries',
        label: 'Add Extra Family Basket of Fries',
        labelEs: 'Agregar Canasta Familiar Extra de Papas',
        price: 6.5,
      },
      {
        id: 'rings-add',
        label: 'Add Basket of Crispy Onion Rings',
        labelEs: 'Agregar Canasta de Aros de Cebolla',
        price: 5.49,
      },
    ],
  },
  {
    id: 'hand-cut-skillet-fries',
    name: 'Hand-Cut Skillet Fries',
    nameEs: 'Papas Cortadas a Mano',
    category: 'Sides & Fries',
    price: 4.49,
    ingredients:
      'Skin-on Idaho Russets cut fresh daily, double-fried golden, flaky sea salt, skillet dip & ketchup.',
    ingredientsEs:
      'Papas Russet con cáscara cortadas cada día, doble fritura dorada, sal de mar, salsa skillet y cátsup.',
    fullDescription:
      'Punched fresh every morning from whole Idaho Russet potatoes, cold-water soaked, and double-fried in clean peanut-free oil until crisp outside and fluffy inside. Served with house mustard-mayo skillet sauce and tomato ketchup.',
    fullDescriptionEs:
      'Cortadas cada mañana de papas enteras Idaho Russet y fritas dos veces en aceite limpio libre de cacahuate hasta quedar crujientes por fuera y suaves por dentro. Con salsa skillet y cátsup.',
    featuredBadge: 'chefs-choice',
    tag: 'Fresh Cut · Vegan',
    tagEs: 'Corte Diario · Vegano',
    allergens: 'Egg (in Skillet Sauce)',
    allergensEs: 'Huevo (en salsa skillet)',
    calories: '420 cal',
    image: '/src/assets/images/card_handcut_fries_1795932704051.jpg',
    addOns: [
      {
        id: 'cheese-sauce',
        label: 'Add Warm Sharp Cheddar Queso',
        labelEs: 'Agregar Queso Cheddar Derretido',
        price: 1.99,
      },
      {
        id: 'bacon-bits',
        label: 'Add Crispy Bacon & Jalapeños',
        labelEs: 'Agregar Tocino Crujiente y Jalapeños',
        price: 2.49,
      },
    ],
  },
  {
    id: 'crispy-onion-rings',
    name: 'Beer-Battered Onion Rings',
    nameEs: 'Aros de Cebolla Crujientes',
    category: 'Sides & Fries',
    price: 5.49,
    ingredients:
      'Thick-cut Texas sweet onions, crispy amber beer batter, served with charred jalapeño ranch.',
    ingredientsEs:
      'Cebolla dulce de Texas en rebanadas gruesas con rebozado crujiente y aderezo ranch de jalapeño.',
    fullDescription:
      'Thick-cut sweet yellow onion rings dipped to order in light craft-lager batter, fried shatteringly crisp, and paired with cool house-made charred jalapeño ranch.',
    fullDescriptionEs:
      'Aros gruesos de cebolla dulce cubiertos al momento con rebozado ligero y fritos hasta quedar dorados y crujientes, servidos con aderezo ranch de jalapeño tatemado.',
    tag: 'Vegetarian',
    tagEs: 'Vegetariano',
    allergens: 'Wheat, Dairy',
    allergensEs: 'Trigo, Lácteos',
    calories: '490 cal',
    image: '/src/assets/images/card_onion_rings_1797963806461.jpg',
    addOns: [
      {
        id: 'extra-ranch',
        label: 'Add Extra Jalapeño Ranch Dip',
        labelEs: 'Agregar Aderezo Ranch Jalapeño Extra',
        price: 0.75,
      },
    ],
  },
  {
    id: 'craft-fountain-sodas',
    name: 'Cold Sodas',
    nameEs: 'Refrescos Fríos',
    category: 'Drinks & Cocktails',
    price: 2.49,
    ingredients:
      'Chilled single 350ml cans or shareable bottles. Choose Coca-Cola, Coca-Cola Zero, Sprite, or Fanta Orange.',
    ingredientsEs:
      'Latas frías de 350ml o botellas para compartir. Elige Coca-Cola, Coca-Cola Zero, Sprite o Fanta Naranja.',
    fullDescription:
      'Pulled straight from our ice-well cooler and served frosty cold. Pick your favorite flavor in a single 350ml can or upgrade to a shareable 1L or 2L bottle for the table.',
    fullDescriptionEs:
      'Directo de nuestro enfriador bien helados. Elige tu sabor favorito en lata individual de 350ml o agrándalo a botella de 1L o 2L para compartir en la mesa.',
    tag: 'Ice-Cold',
    tagEs: 'Bien Fríos',
    allergens: 'None',
    allergensEs: 'Ninguno',
    calories: '0–150 cal',
    image: '/src/assets/images/soda_coca_cola_can_1797966735546.jpg',
    variantLabel: 'Flavor',
    variantLabelEs: 'Sabor',
    variants: ['Coca-Cola', 'Coca-Cola Zero', 'Sprite', 'Fanta Orange'],
    variantMeta: {
      'Coca-Cola': {
        priceDelta: 0,
        canImage: '/src/assets/images/soda_coca_cola_can_1797966735546.jpg',
        bottleImage: '/src/assets/images/soda_coca_cola_bottle_1797966751643.jpg',
        canMatchesBrand: true,
      },
      'Coca-Cola Zero': {
        priceDelta: 0,
        canImage: '/src/assets/images/soda_coke_zero_can_1797966734811.jpg',
        bottleImage: '/src/assets/images/soda_coke_zero_bottle_1797966754308.jpg',
        canMatchesBrand: true,
      },
      Sprite: {
        priceDelta: 0,
        canImage: '/src/assets/images/soda_sprite_can_1797966736412.jpg',
        bottleImage: '/src/assets/images/soda_sprite_bottle_1797966752844.jpg',
        canMatchesBrand: true,
      },
      'Fanta Orange': {
        priceDelta: 0,
        canImage: '/src/assets/images/soda_fanta_can_1797966751390.jpg',
        bottleImage: '/src/assets/images/soda_fanta_bottle_1797966754239.jpg',
        canMatchesBrand: true,
      },
    },
    sizeLabel: 'Size',
    sizeLabelEs: 'Tamaño',
    defaultSizeId: 'soda-can-350',
    sizes: [
      {
        id: 'soda-can-350',
        label: '350ml Can',
        labelEs: 'Lata 350ml',
        shortLabel: '350ml',
        container: 'can',
        basePrice: 2.49,
        scale: 1.0,
      },
      {
        id: 'soda-bottle-1l',
        label: '1L Bottle',
        labelEs: 'Botella 1L',
        shortLabel: '1L',
        container: 'bottle',
        basePrice: 3.99,
        scale: 0.98,
      },
      {
        id: 'soda-bottle-2l',
        label: '2L Bottle',
        labelEs: 'Botella 2L',
        shortLabel: '2L',
        container: 'bottle',
        basePrice: 5.49,
        scale: 1.08,
      },
    ],
    addOns: [
      {
        id: 'ice-cup',
        label: 'Serve with Cup of Pebble Ice & Lime',
        labelEs: 'Servir con Vaso de Hielo y Limón',
        price: 0.0,
      },
      {
        id: 'soda-four-pack',
        label: 'Add 4-Pack of Cans (Same Flavor)',
        labelEs: 'Pack de 4 Latas (Mismo Sabor)',
        price: 6.99,
      },
    ],
  },
  {
    id: 'cold-bottled-beers',
    name: 'Cold Beers & Cans',
    nameEs: 'Cervezas Frías y Latas',
    category: 'Drinks & Cocktails',
    price: 7.49,
    ingredients:
      'Served ice-cold at 34°F. Pick your brand and container size — imported lagers +$1.00.',
    ingredientsEs:
      'Servidas bien frías a 1°C. Elige tu marca y tamaño — importadas +$1.00.',
    fullDescription:
      'Single chilled domestic and imported lagers pulled straight from our ice-well cooler. Imported Heineken and Amstel carry a +$1.00 tier over domestic Budweiser and Bud Light. Must be 21+ with valid ID.',
    fullDescriptionEs:
      'Cervezas nacionales e importadas bien heladas directo de nuestro enfriador. Heineken y Amstel importadas tienen +$1.00 sobre Budweiser y Bud Light nacionales. Solo mayores de 21 años con identificación.',
    featuredBadge: 'most-popular',
    tag: 'Ice-Cold · 21+',
    tagEs: 'Bien Fría · 21+',
    allergens: 'Barley, Wheat (Gluten)',
    allergensEs: 'Cebada, Trigo (Gluten)',
    calories: '110–150 cal',
    image: '/src/assets/images/beer_heineken_bottle_1797965599808.jpg',
    variantLabel: 'Brand',
    variantLabelEs: 'Marca',
    variants: ['Heineken', 'Budweiser', 'Amstel', 'Bud Light'],
    variantMeta: {
      Heineken: {
        tier: 'imported',
        priceDelta: 1.0,
        bottleImage: '/src/assets/images/beer_heineken_bottle_1797965599808.jpg',
        canImage: '/src/assets/images/heineken_sleek_can_1797966733111.jpg',
        canMatchesBrand: true,
      },
      Budweiser: {
        tier: 'domestic',
        priceDelta: 0,
        bottleImage: '/src/assets/images/beer_budweiser_bottle_1797965599841.jpg',
        canImage: '/src/assets/images/budweiser_red_can_1797966734468.jpg',
        canMatchesBrand: true,
      },
      Amstel: {
        tier: 'imported',
        priceDelta: 1.0,
        bottleImage: '/src/assets/images/beer_amstel_bottle_1797965601300.jpg',
        canImage: '/src/assets/images/amstel_lager_can_1797966734392.jpg',
        canMatchesBrand: true,
      },
      'Bud Light': {
        tier: 'domestic',
        priceDelta: 0,
        bottleImage: '/src/assets/images/beer_budlight_bottle_1797965601036.jpg',
        canImage: '/src/assets/images/beer_budlight_can_1797965601446.jpg',
        canMatchesBrand: true,
      },
    },
    sizeLabel: 'Size',
    sizeLabelEs: 'Tamaño',
    defaultSizeId: 'bottle-600',
    sizes: [
      {
        id: 'can-350',
        label: '350ml Can',
        labelEs: 'Lata 350ml',
        shortLabel: '350ml',
        container: 'can',
        basePrice: 3.99,
        scale: 0.98,
      },
      {
        id: 'bottle-300',
        label: '300ml Bottle',
        labelEs: 'Botella 300ml',
        shortLabel: '300ml',
        container: 'bottle',
        basePrice: 4.49,
        scale: 0.9,
      },
      {
        id: 'bottle-600',
        label: '600ml Bottle',
        labelEs: 'Botella 600ml',
        shortLabel: '600ml',
        container: 'bottle',
        basePrice: 6.49,
        scale: 1.0,
      },
      {
        id: 'bottle-1000',
        label: '1L Bottle',
        labelEs: 'Botella 1L',
        shortLabel: '1L',
        container: 'bottle',
        basePrice: 9.49,
        scale: 1.12,
      },
    ],
    addOns: [
      {
        id: 'chilled-mug',
        label: 'Serve in Frosted Mug with Lime',
        labelEs: 'Servir en Tarro Helado con Limón',
        price: 0.0,
      },
      {
        id: 'beer-bucket',
        label: 'Add Ice Bucket of 4 (Same Brand)',
        labelEs: 'Cubeta con Hielo (4 del Mismo Tipo)',
        price: 17.5,
      },
    ],
  },
  {
    id: 'signature-cocktails',
    name: 'Signature Cocktails',
    nameEs: 'Cócteles de la Casa',
    category: 'Drinks & Cocktails',
    price: 11.99,
    ingredients:
      'Handcrafted bar pours over clear ice with fresh citrus. Choose Gin Tonic, Whiskey Sour, or Vodka Mule.',
    ingredientsEs:
      'Preparados al momento sobre hielo cristalino con cítricos frescos. Elige Gin Tonic, Whiskey Sour o Vodka Mule.',
    fullDescription:
      'Moody Austin bar classics built to pair with smoky smash burgers: crisp botanical Gin Tonic with lime, velvety shaken Whiskey Sour with lemon twist, or spicy ginger Vodka Mule with fresh mint.',
    fullDescriptionEs:
      'Clásicos de bar pensados para acompañar nuestras hamburguesas: refrescante Gin Tonic con limón, cremoso Whiskey Sour con twist de limón amarillo o Vodka Mule con jengibre y menta.',
    featuredBadge: 'chefs-choice',
    tag: 'Handcrafted · 21+',
    tagEs: 'Artesanal · 21+',
    allergens: 'None',
    allergensEs: 'Ninguno',
    calories: '180–240 cal',
    image: '/src/assets/images/card_signature_cocktails_1797963808052.jpg',
    variantLabel: 'Cocktail',
    variantLabelEs: 'Cóctel',
    variants: ['Gin Tonic', 'Whiskey Sour', 'Vodka Mule'],
    addOns: [
      {
        id: 'double-pour',
        label: 'Make It A Double Pour',
        labelEs: 'Hacerlo Trago Doble',
        price: 4.5,
      },
      {
        id: 'smoked-rosemary',
        label: 'Add Charred Rosemary & Citrus Garnish',
        labelEs: 'Agregar Romero Ahumado y Cítricos',
        price: 1.0,
      },
    ],
  },
];
