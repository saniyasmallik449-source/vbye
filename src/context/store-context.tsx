"use client";

import * as React from "react";
import {
  PRODUCTS,
  type CollectionId,
  type Product,
  type ProductCategory,
  type StyleCategory,
} from "@/data/products";

export interface CartItem {
  product: Product;
  size: string;
  color: string;
  quantity: number;
}

interface ToastState {
  id: number;
  title: string;
  subtitle?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  cartSubtotal: number;
  isCartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (
    product: Product,
    size?: string,
    quantity?: number,
    openDrawer?: boolean,
    color?: string,
  ) => void;
  addItemsToCart: (
    entries: {
      product: Product;
      size?: string;
      quantity?: number;
      color?: string;
    }[],
    toastTitle?: string,
    toastSubtitle?: string,
  ) => void;
  removeFromCart: (productId: string, size: string, color?: string) => void;
  updateQuantity: (
    productId: string,
    size: string,
    quantity: number,
    color?: string,
  ) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  selectedProduct: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  expressCheckoutItem: CartItem | null;
  startShopNow: (
    product: Product,
    size?: string,
    quantity?: number,
    color?: string,
  ) => void;
  startCartCheckout: () => void;
  activeCategory: ProductCategory | "All";
  setActiveCategory: (category: ProductCategory | "All") => void;
  activeStyleCategory: StyleCategory;
  setActiveStyleCategory: (style: StyleCategory) => void;
  selectedRailOutfitId: string | null;
  setSelectedRailOutfitId: (id: string | null) => void;
  tryOnProduct: Product | null;
  tryOnSize: string;
  setTryOnSize: (size: string) => void;
  tryOnColor: string;
  setTryOnColor: (color: string) => void;
  tryOnRunwayLookIndex: number;
  setTryOnRunwayLookIndex: (index: number) => void;
  triggerTryOn: (product: Product, size?: string, color?: string) => void;
  clearTryOn: () => void;
  activeCollection: CollectionId | "all";
  setActiveCollection: (collection: CollectionId | "all") => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  navigateToCatalog: (options?: {
    category?: ProductCategory | "All";
    collection?: CollectionId | "all";
    search?: string;
  }) => void;
  toast: ToastState | null;
  dismissToast: () => void;
}

const StoreContext = React.createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = "maison-vael-cart-v1";
const WISHLIST_STORAGE_KEY = "maison-vael-wishlist-v1";

function isActiveCatalogProductId(id?: string): boolean {
  if (!id) return false;
  if (id.startsWith("runway-")) return true;
  return PRODUCTS.some((product) => product.id === id);
}

function createPersistedStore<T>(
  key: string,
  emptyValue: T,
  sanitize?: (value: T) => T,
) {
  let cache: T = emptyValue;
  let initialized = false;
  const listeners = new Set<() => void>();

  function read(): T {
    if (typeof window === "undefined") return emptyValue;
    if (!initialized) {
      initialized = true;
      try {
        const raw = window.localStorage.getItem(key);
        if (raw) {
          const parsed = JSON.parse(raw) as T;
          cache = sanitize ? sanitize(parsed) : parsed;
        }
      } catch {
        cache = emptyValue;
      }
    }
    return cache;
  }

  function write(updater: (prev: T) => T) {
    const next = updater(read());
    cache = next;
    try {
      window.localStorage.setItem(key, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    listeners.forEach((listener) => listener());
  }

  function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
      listeners.delete(listener);
    };
  }

  return {
    getSnapshot: read,
    getServerSnapshot: () => emptyValue,
    subscribe,
    write,
  };
}

const EMPTY_CART: CartItem[] = [];
const EMPTY_WISHLIST: string[] = [];

const cartStore = createPersistedStore<CartItem[]>(
  CART_STORAGE_KEY,
  EMPTY_CART,
  (items) =>
    Array.isArray(items)
      ? items.filter((item) => isActiveCatalogProductId(item?.product?.id))
      : EMPTY_CART,
);
const wishlistStore = createPersistedStore<string[]>(
  WISHLIST_STORAGE_KEY,
  EMPTY_WISHLIST,
  (ids) =>
    Array.isArray(ids)
      ? ids.filter((id) => isActiveCatalogProductId(id))
      : EMPTY_WISHLIST,
);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const cart = React.useSyncExternalStore(
    cartStore.subscribe,
    cartStore.getSnapshot,
    cartStore.getServerSnapshot,
  );
  const wishlist = React.useSyncExternalStore(
    wishlistStore.subscribe,
    wishlistStore.getSnapshot,
    wishlistStore.getServerSnapshot,
  );

  const [isCartOpen, setCartOpen] = React.useState(false);
  const [selectedProduct, setSelectedProduct] = React.useState<Product | null>(
    null,
  );
  const [checkoutOpen, setCheckoutOpen] = React.useState(false);
  const [expressCheckoutItem, setExpressCheckoutItem] =
    React.useState<CartItem | null>(null);

  const [activeCategory, setActiveCategory] = React.useState<
    ProductCategory | "All"
  >("All");
  const [activeStyleCategory, setActiveStyleCategory] =
    React.useState<StyleCategory>("All");
  const [selectedRailOutfitId, setSelectedRailOutfitId] = React.useState<
    string | null
  >(null);
  const [tryOnProduct, setTryOnProduct] = React.useState<Product | null>(null);
  const [tryOnSize, setTryOnSize] = React.useState<string>("M");
  const [tryOnColor, setTryOnColor] = React.useState<string>("");
  const [tryOnRunwayLookIndex, setTryOnRunwayLookIndex] =
    React.useState<number>(0);

  const [activeCollection, setActiveCollection] = React.useState<
    CollectionId | "all"
  >("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [toast, setToast] = React.useState<ToastState | null>(null);
  const toastTimer = React.useRef<number | null>(null);

  const showToast = React.useCallback((title: string, subtitle?: string) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast({ id: Date.now(), title, subtitle });
    toastTimer.current = window.setTimeout(() => setToast(null), 3200);
  }, []);

  const dismissToast = React.useCallback(() => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const addToCart = React.useCallback(
    (
      product: Product,
      size?: string,
      quantity = 1,
      openDrawer = false,
      color?: string,
    ) => {
      const chosenSize =
        size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M";
      const chosenColor = color ?? product.colorName;
      cartStore.write((prev) => {
        const existing = prev.find(
          (item) =>
            item.product.id === product.id &&
            item.size === chosenSize &&
            (item.color ?? item.product.colorName) === chosenColor,
        );
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id &&
            item.size === chosenSize &&
            (item.color ?? item.product.colorName) === chosenColor
              ? { ...item, color: chosenColor, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [
          ...prev,
          { product, size: chosenSize, color: chosenColor, quantity },
        ];
      });
      showToast(
        "Added to bag",
        `${product.name} · ${chosenColor} · Size ${chosenSize}`,
      );
      if (openDrawer) setCartOpen(true);
    },
    [showToast],
  );

  const addItemsToCart = React.useCallback(
    (
      entries: {
        product: Product;
        size?: string;
        quantity?: number;
        color?: string;
      }[],
      toastTitle?: string,
      toastSubtitle?: string,
    ) => {
      if (entries.length === 0) return;
      cartStore.write((prev) => {
        const next = [...prev];
        for (const entry of entries) {
          const chosenSize =
            entry.size ??
            entry.product.sizes[Math.min(1, entry.product.sizes.length - 1)] ??
            "M";
          const chosenColor = entry.color ?? entry.product.colorName;
          const qty = Math.max(1, entry.quantity ?? 1);
          const idx = next.findIndex(
            (item) =>
              item.product.id === entry.product.id &&
              item.size === chosenSize &&
              (item.color ?? item.product.colorName) === chosenColor,
          );
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              color: chosenColor,
              quantity: Math.min(20, next[idx].quantity + qty),
            };
          } else {
            next.push({
              product: entry.product,
              size: chosenSize,
              color: chosenColor,
              quantity: Math.min(20, qty),
            });
          }
        }
        return next;
      });
      if (entries.length === 1) {
        const only = entries[0];
        const chosenSize =
          only.size ??
          only.product.sizes[Math.min(1, only.product.sizes.length - 1)] ??
          "M";
        const chosenColor = only.color ?? only.product.colorName;
        showToast(
          toastTitle ?? "Added to bag",
          toastSubtitle ??
            `${only.product.name} · ${chosenColor} · Size ${chosenSize}`,
        );
      } else {
        showToast(
          toastTitle ?? "Look added to bag",
          toastSubtitle ?? `${entries.length} pieces added to your shopping bag`,
        );
      }
    },
    [showToast],
  );

  const removeFromCart = React.useCallback(
    (productId: string, size: string, color?: string) => {
      cartStore.write((prev) =>
        prev.filter((item) => {
          const itemColor = item.color ?? item.product.colorName;
          const matchColor = color === undefined || itemColor === color;
          return !(
            item.product.id === productId &&
            item.size === size &&
            matchColor
          );
        }),
      );
    },
    [],
  );

  const updateQuantity = React.useCallback(
    (productId: string, size: string, quantity: number, color?: string) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, color);
        return;
      }
      cartStore.write((prev) =>
        prev.map((item) => {
          const itemColor = item.color ?? item.product.colorName;
          const matchColor = color === undefined || itemColor === color;
          return item.product.id === productId &&
            item.size === size &&
            matchColor
            ? { ...item, quantity }
            : item;
        }),
      );
    },
    [removeFromCart],
  );

  const clearCart = React.useCallback(() => {
    cartStore.write(() => []);
  }, []);

  const toggleWishlist = React.useCallback(
    (product: Product) => {
      wishlistStore.write((prev) => {
        const exists = prev.includes(product.id);
        showToast(
          exists ? "Removed from saved" : "Saved to wishlist",
          product.name,
        );
        return exists
          ? prev.filter((id) => id !== product.id)
          : [...prev, product.id];
      });
    },
    [showToast],
  );

  const openProduct = React.useCallback((product: Product) => {
    setSelectedProduct(product);
  }, []);

  const closeProduct = React.useCallback(() => {
    setSelectedProduct(null);
  }, []);

  const startShopNow = React.useCallback(
    (product: Product, size?: string, quantity = 1, color?: string) => {
      const chosenSize =
        size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M";
      const chosenColor = color ?? product.colorName;
      setExpressCheckoutItem({
        product,
        size: chosenSize,
        color: chosenColor,
        quantity: Math.max(1, quantity),
      });
      setSelectedProduct(null);
      setCheckoutOpen(true);
    },
    [],
  );

  const startCartCheckout = React.useCallback(() => {
    setExpressCheckoutItem(null);
    setCartOpen(false);
    setCheckoutOpen(true);
  }, []);

  const triggerTryOn = React.useCallback(
    (product: Product, size?: string, color?: string) => {
      const chosenSize =
        size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M";
      const chosenColor = color ?? product.colorName;
      const lookIndex = product.recommendedRunwayLook ?? 0;
      setTryOnProduct(product);
      setTryOnSize(chosenSize);
      setTryOnColor(chosenColor);
      setTryOnRunwayLookIndex(lookIndex);
      setSelectedRailOutfitId(product.id);
      setSelectedProduct(null);
      showToast(
        "Try-On Runway Ready",
        `${product.name} (${chosenColor} · ${chosenSize}) styled on runway`,
      );
      const runwayEl = document.getElementById("runway");
      if (runwayEl) {
        runwayEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [showToast],
  );

  const clearTryOn = React.useCallback(() => {
    setTryOnProduct(null);
  }, []);

  const navigateToCatalog = React.useCallback(
    (options?: {
      category?: ProductCategory | "All";
      collection?: CollectionId | "all";
      search?: string;
    }) => {
      if (options?.category !== undefined) setActiveCategory(options.category);
      if (options?.collection !== undefined)
        setActiveCollection(options.collection);
      if (options?.search !== undefined) setSearchQuery(options.search);
      const el = document.getElementById("catalog");
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [],
  );

  const cartCount = React.useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = React.useMemo(
    () =>
      cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  const value = React.useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      setCartOpen,
      addToCart,
      addItemsToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      selectedProduct,
      openProduct,
      closeProduct,
      checkoutOpen,
      setCheckoutOpen,
      expressCheckoutItem,
      startShopNow,
      startCartCheckout,
      activeCategory,
      setActiveCategory,
      activeStyleCategory,
      setActiveStyleCategory,
      selectedRailOutfitId,
      setSelectedRailOutfitId,
      tryOnProduct,
      tryOnSize,
      setTryOnSize,
      tryOnColor,
      setTryOnColor,
      tryOnRunwayLookIndex,
      setTryOnRunwayLookIndex,
      triggerTryOn,
      clearTryOn,
      activeCollection,
      setActiveCollection,
      searchQuery,
      setSearchQuery,
      navigateToCatalog,
      toast,
      dismissToast,
    }),
    [
      cart,
      cartCount,
      cartSubtotal,
      isCartOpen,
      addToCart,
      addItemsToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      wishlist,
      toggleWishlist,
      selectedProduct,
      openProduct,
      closeProduct,
      checkoutOpen,
      expressCheckoutItem,
      startShopNow,
      startCartCheckout,
      activeCategory,
      activeStyleCategory,
      selectedRailOutfitId,
      tryOnProduct,
      tryOnSize,
      tryOnColor,
      tryOnRunwayLookIndex,
      triggerTryOn,
      clearTryOn,
      activeCollection,
      searchQuery,
      navigateToCatalog,
      toast,
      dismissToast,
    ],
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used inside StoreProvider");
  }
  return ctx;
}
