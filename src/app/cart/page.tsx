"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";

export default function CartPage() {
  const { items, removeItem, updateQuantity, totalPrice, totalItems } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-2xl font-semibold text-gray-900 mb-2">Your cart is empty</h1>
          <p className="text-gray-600 mb-8">Add a fragrance to get started.</p>
          <Link href="/" className="inline-flex items-center justify-center px-6 py-3 bg-xscents-amber text-white font-semibold rounded-lg hover:bg-xscents-gold">
            Shop now
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 mb-8">
        Cart <span className="text-gray-500">({totalItems()} items)</span>
      </h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={`${item.productId}-${item.size}`}
            className="flex flex-col sm:flex-row gap-4 p-4 rounded-lg bg-white border border-gray-200"
          >
            <div className="w-full sm:w-24 aspect-[3/4] rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
              <ProductImage product={item.product} className="w-full h-full" />
            </div>
            <div className="flex-1 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="font-medium text-gray-900">{item.product.name}</h3>
                <p className="text-sm text-gray-500">{item.size}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2 border border-gray-300 rounded-lg p-1">
                  <button type="button" onClick={() => updateQuantity(item.productId, item.size, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center rounded text-gray-600 hover:bg-gray-100">−</button>
                  <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.productId, item.size, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center rounded text-gray-600 hover:bg-gray-100">+</button>
                </div>
                <p className="font-semibold text-gray-900 w-24 text-right">{formatPrice(item.product.price * item.quantity)}</p>
                <button type="button" onClick={() => removeItem(item.productId, item.size)} className="text-sm text-gray-500 hover:text-red-600">Remove</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
        <Link href="/" className="text-xscents-amber hover:underline font-medium">← Continue shopping</Link>
        <div className="flex items-center gap-6">
          <p className="text-xl font-semibold text-gray-900">Total: <span className="text-xscents-amber">{formatPrice(totalPrice())}</span></p>
          <Link href="/checkout" className="inline-flex items-center justify-center px-8 py-3 bg-xscents-amber text-white font-semibold rounded-lg hover:bg-xscents-gold">
            Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}
