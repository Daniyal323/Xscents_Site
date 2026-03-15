import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Product, CartItem } from "@/types";

export type FlyState = { from: { x: number; y: number }; productName: string } | null;

interface SiteSettings {
  delivery_charge: string;
  free_delivery_above: string;
}

interface BundleDiscount {
  min_items: number;
  discount_percent: number;
  label: string;
}

interface CartStore {
  items: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  token: string | null;
  setToken: (token: string | null) => void;
  flyState: FlyState;
  setFlyState: (state: FlyState) => void;
  setCartIconPosition: (pos: { x: number; y: number } | null) => void;
  cartIconPosition: { x: number; y: number } | null;
  settings: SiteSettings | null;
  bundleDiscounts: BundleDiscount[];
  fetchSettings: (apiBase: string) => Promise<void>;
  addItem: (product: Product, quantity?: number, size?: string) => void;
  removeItem: (productId: string, size: string) => void;
  updateQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: () => number;
  totalPrice: () => number;
  getSummary: () => {
    subtotal: number;
    bundleDiscount: number;
    bundleLabel: string;
    subscriberDiscount: number;
    delivery: number;
    total: number;
  };
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      cartOpen: false,
      setCartOpen: (open) => set({ cartOpen: open }),
      token: null,
      setToken: (token) => set({ token }),
      flyState: null,
      setFlyState: (state) => set({ flyState: state }),
      cartIconPosition: null,
      setCartIconPosition: (pos) => set({ cartIconPosition: pos }),
      settings: null,
      bundleDiscounts: [],
      fetchSettings: async (apiBase) => {
        try {
          const [sRes, dRes] = await Promise.all([
            fetch(`${apiBase}/settings/`),
            fetch(`${apiBase}/bundle-discounts/`)
          ]);
          if (sRes.ok) set({ settings: await sRes.json() });
          if (dRes.ok) set({ bundleDiscounts: await dRes.json() });
        } catch (e) {
          console.error("Store init error", e);
        }
      },
      addItem: (product, quantity = 1, size = "50ml") => {
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === product.id && i.size === size
          );
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.productId === product.id && i.size === size
                  ? { ...i, quantity: i.quantity + quantity }
                  : i
              ),
            };
          }
          return {
            items: [...state.items, { productId: product.id, product, quantity, size }],
          };
        });
      },
      removeItem: (productId, size) => {
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.productId === productId && i.size === size)
          ),
        }));
      },
      updateQuantity: (productId, size, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, size);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId && i.size === size
              ? { ...i, quantity }
              : i
          ),
        }));
      },
      clearCart: () => set({ items: [] }),
      totalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),
      totalPrice: () =>
        get().items.reduce((acc, i) => acc + i.product.price * i.quantity, 0),
      getSummary: () => {
        const { items, settings, bundleDiscounts } = get();
        const subtotal = items.reduce((acc, i) => acc + i.product.price * i.quantity, 0);
        const itemCount = items.reduce((acc, i) => acc + i.quantity, 0);

        // 1. Bundle Discount (Quantity based)
        let bDisc = 0;
        let bLabel = "";
        const activeBundle = [...bundleDiscounts]
          .sort((a, b) => b.min_items - a.min_items)
          .find(d => itemCount >= d.min_items);

        if (activeBundle) {
          bDisc = (subtotal * activeBundle.discount_percent) / 100;
          bLabel = activeBundle.label;
        }

        // 2. Subscriber Discount (5% if code in localStorage)
        let sDisc = 0;
        if (typeof window !== 'undefined') {
          const hasCode = localStorage.getItem("xscents_discount_applied") === "5PERCENT";
          if (hasCode) {
            sDisc = ((subtotal - bDisc) * 5) / 100;
          }
        }

        const discountedSubtotal = subtotal - bDisc - sDisc;

        // 3. Delivery
        let delivery = 0;
        if (settings && discountedSubtotal > 0) {
          const limit = parseFloat(settings.free_delivery_above);
          if (limit > 0 && discountedSubtotal < limit) {
            delivery = parseFloat(settings.delivery_charge);
          }
        }

        return {
          subtotal,
          bundleDiscount: bDisc,
          bundleLabel: bLabel,
          subscriberDiscount: sDisc,
          delivery,
          total: discountedSubtotal + delivery
        };
      }
    }),
    { name: "xscents-cart", partialize: (s) => ({ items: s.items, token: s.token }) }
  )
);
