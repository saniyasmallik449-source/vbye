"use client";

import * as React from "react";
import type { CollectionId, Product, ProductCategory } from "@/data/products";

export interface CartItem {
  product: Product;
  size: string;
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
  ) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (product: Product) => void;
  selectedProduct: Product | null;
  openProduct: (product: Product) => void;
  closeProduct: () => void;
  checkoutOpen: boolean;
  setCheckoutOpen: (open: boolean) => void;
  expressCheckoutItem: CartItem | null;
  startShopNow: (product: Product, size?: string) => void;
  startCartCheckout: () => void;
  activeCategory: ProductCategory | "All";
  setActiveCategory: (category: ProductCategory | "All") => void;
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

function createPersistedStore<T>(key: string, emptyValue: T) {
  let cache: T = emptyValue;
  let initialized = false;
  const listeners = new Set<() => void>();

  function read(): T {
    if (typeof window === "undefined") return emptyValue;
    if (!initialized) {
      initialized = true;
      try {
        const raw = window.localStorage.getItem(key);
        if (raw) cache = JSON.parse(raw) as T;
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
);
const wishlistStore = createPersistedStore<string[]>(
  WISHLIST_STORAGE_KEY,
  EMPTY_WISHLIST,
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
    ) => {
      const chosenSize =
        size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M";
      cartStore.write((prev) => {
        const existing = prev.find(
          (item) => item.product.id === product.id && item.size === chosenSize,
        );
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id && item.size === chosenSize
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          );
        }
        return [...prev, { product, size: chosenSize, quantity }];
      });
      showToast("Added to bag", `${product.name} · Size ${chosenSize}`);
      if (openDrawer) setCartOpen(true);
    },
    [showToast],
  );

  const removeFromCart = React.useCallback((productId: string, size: string) => {
    cartStore.write((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.size === size),
      ),
    );
  }, []);

  const updateQuantity = React.useCallback(
    (productId: string, size: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, size);
        return;
      }
      cartStore.write((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity }
            : item,
        ),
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
    (product: Product, size?: string) => {
      const chosenSize =
        size ?? product.sizes[Math.min(1, product.sizes.length - 1)] ?? "M";
      setExpressCheckoutItem({ product, size: chosenSize, quantity: 1 });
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
