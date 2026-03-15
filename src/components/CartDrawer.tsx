"use client";

import Link from "next/link";
import { createPortal } from "react-dom";
import { useCartStore } from "@/lib/store";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, ArrowRight, Minus, Plus, Trash2 } from "lucide-react";

export function CartDrawer() {
  const { cartOpen, setCartOpen, items, removeItem, updateQuantity, totalPrice, getSummary } = useCartStore();

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {cartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-xscents-black/60 backdrop-blur-sm z-[100]"
            onClick={() => setCartOpen(false)}
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-xscents-black border-l border-xscents-gold/10 shadow-2xl z-[101] flex flex-col"
          >
            <div className="p-8 border-b border-xscents-gold/10 flex items-center justify-between">
              <div>
                <h2 className="font-display italic text-2xl text-xscents-pearl">Shopping Bag</h2>
                <p className="text-[10px] tracking-widest text-xscents-gold uppercase mt-1">Maison Xscents</p>
              </div>
              <button
                onClick={() => setCartOpen(false)}
                className="p-2 text-xscents-pearl/50 hover:text-xscents-gold transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-8 space-y-8">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4 opacity-30">
                  <ShoppingBag size={48} strokeWidth={1} className="text-xscents-pearl" />
                  <p className="font-display italic text-xl text-xscents-pearl">Your bag is empty</p>
                </div>
              ) : (
                <ul className="space-y-8">
                  {items.map((item) => (
                    <motion.li
                      layout
                      key={`${item.productId}-${item.size}`}
                      className="flex gap-6 group"
                    >
                      <div className="w-24 aspect-[3/4] bg-xscents-pearl/5 border border-xscents-gold/10 overflow-hidden flex-shrink-0">
                        <ProductImage product={item.product} className="w-full h-full scale-110 group-hover:scale-125 transition-transform duration-700" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between py-1">
                        <div>
                          <p className="font-display text-lg text-xscents-pearl">{item.product.name}</p>
                          <p className="text-[10px] tracking-widest text-xscents-gold uppercase mt-1">{item.size}</p>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="flex items-center border border-xscents-gold/10 rounded-full px-2 py-1">
                            <button onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)} className="p-1 text-xscents-pearl/30 hover:text-xscents-gold"><Minus size={12} /></button>
                            <span className="text-xs w-8 text-center text-xscents-pearl">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)} className="p-1 text-xscents-pearl/30 hover:text-xscents-gold"><Plus size={12} /></button>
                          </div>
                          <button onClick={() => removeItem(item.productId, item.size)} className="text-xscents-pearl/20 hover:text-red-400 transition-colors"><Trash2 size={14} /></button>
                        </div>
                      </div>
                      <div className="text-right py-1">
                        <p className="text-sm font-semibold text-xscents-pearl">{formatPrice(item.product.price * item.quantity)}</p>
                      </div>
                    </motion.li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 && (
              <div className="p-8 border-t border-xscents-gold/10 space-y-4 bg-xscents-gold/5">
                <div className="space-y-2 pb-4 border-b border-xscents-gold/5">
                  <div className="flex justify-between text-[10px] tracking-widest uppercase">
                    <span className="text-xscents-pearl/50">Subtotal</span>
                    <span className="text-xscents-pearl">{formatPrice(getSummary().subtotal)}</span>
                  </div>

                  {getSummary().bundleDiscount > 0 && (
                    <div className="flex justify-between text-[10px] tracking-widest uppercase text-xscents-gold">
                      <span>{getSummary().bundleLabel}</span>
                      <span>-{formatPrice(getSummary().bundleDiscount)}</span>
                    </div>
                  )}

                  {getSummary().subscriberDiscount > 0 && (
                    <div className="flex justify-between text-[10px] tracking-widest uppercase text-xscents-gold">
                      <span>Welcome Discount (5%)</span>
                      <span>-{formatPrice(getSummary().subscriberDiscount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-[10px] tracking-widest uppercase">
                    <span className="text-xscents-pearl/50">Delivery</span>
                    <span className="text-xscents-pearl">
                      {getSummary().delivery > 0 ? formatPrice(getSummary().delivery) : "FREE"}
                    </span>
                  </div>
                </div>

                <div className="flex justify-between items-end pt-2">
                  <span className="text-[10px] tracking-[0.3em] uppercase text-xscents-gold font-bold">Total</span>
                  <span className="text-2xl font-display text-xscents-pearl italic">{formatPrice(getSummary().total)}</span>
                </div>

                <Link
                  href="/checkout"
                  onClick={() => setCartOpen(false)}
                  className="w-full py-5 bg-xscents-gold text-xscents-black text-xs tracking-[0.3em] uppercase font-bold hover:bg-xscents-pearl transition-all flex items-center justify-center gap-4 mt-4"
                >
                  Proceed to Checkout <ArrowRight size={16} />
                </Link>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
