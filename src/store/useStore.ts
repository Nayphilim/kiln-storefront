"use client";

import { create } from "zustand";
import { FREE_SHIP_THRESHOLD, productById, STANDARD_SHIPPING, type Product } from "@/lib/products";

export type CartItem = { id: string; variant: string; qty: number };

export type CartLine = CartItem & {
  product: Product;
  lineTotal: number;
};

type StoreState = {
  cart: CartItem[];
  cartOpen: boolean;
  searchOpen: boolean;
  searchQuery: string;
  toast: string | null;
  lastOrder: string | null;

  addToCart: (id: string, variant: string, qty: number) => void;
  changeQty: (id: string, variant: string, delta: number) => void;
  removeItem: (id: string, variant: string) => void;

  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  setSearchQuery: (q: string) => void;

  showToast: (msg: string) => void;
  placeOrder: () => string;
};

let toastTimer: ReturnType<typeof setTimeout> | undefined;

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  cartOpen: false,
  searchOpen: false,
  searchQuery: "",
  toast: null,
  lastOrder: null,

  addToCart: (id, variant, qty) => {
    const { cart } = get();
    const existing = cart.find((i) => i.id === id && i.variant === variant);
    const next = existing
      ? cart.map((i) => (i === existing ? { ...i, qty: i.qty + qty } : i))
      : [...cart, { id, variant, qty }];
    set({ cart: next });
    const product = productById(id);
    if (product) get().showToast(`Added to cart — ${product.name}`);
  },

  changeQty: (id, variant, delta) => {
    const next = get()
      .cart.map((i) => (i.id === id && i.variant === variant ? { ...i, qty: i.qty + delta } : i))
      .filter((i) => i.qty > 0);
    set({ cart: next });
  },

  removeItem: (id, variant) => {
    set({ cart: get().cart.filter((i) => !(i.id === id && i.variant === variant)) });
  },

  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),
  openSearch: () => set({ searchOpen: true, searchQuery: "" }),
  closeSearch: () => set({ searchOpen: false }),
  setSearchQuery: (q) => set({ searchQuery: q }),

  showToast: (msg) => {
    clearTimeout(toastTimer);
    set({ toast: msg });
    toastTimer = setTimeout(() => set({ toast: null }), 2200);
  },

  placeOrder: () => {
    // No RNG at module scope — generated on the user action, client-side only.
    const orderNo = "#KL-" + (1000 + Math.floor(Math.random() * 9000));
    set({ lastOrder: orderNo, cart: [], cartOpen: false });
    return orderNo;
  },
}));

// ---- Derived selectors (pure; call with the current cart) ----

export function cartLines(cart: CartItem[]): CartLine[] {
  return cart.flatMap((item) => {
    const product = productById(item.id);
    if (!product) return [];
    return [{ ...item, product, lineTotal: product.price * item.qty }];
  });
}

export const cartCount = (cart: CartItem[]): number => cart.reduce((n, i) => n + i.qty, 0);

export const subtotal = (cart: CartItem[]): number =>
  cartLines(cart).reduce((n, l) => n + l.lineTotal, 0);

export function shipping(sub: number): number {
  return sub >= FREE_SHIP_THRESHOLD || sub === 0 ? 0 : STANDARD_SHIPPING;
}
