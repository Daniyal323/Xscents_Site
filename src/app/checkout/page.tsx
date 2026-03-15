"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCartStore } from "@/lib/store";
import { formatPrice } from "@/lib/format";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getSummary, clearCart } = useCartStore();
  const summary = getSummary();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    email: "",
    name: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
  });

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-4">
        <h1 className="text-2xl font-semibold text-gray-900 mb-4">Your cart is empty</h1>
        <Link href="/" className="text-xscents-amber hover:underline">Go to shop</Link>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          postal_code: form.postalCode,
          items: items.map((i) => ({
            product_id: i.productId,
            quantity: i.quantity,
            size_ml: parseInt(i.size) || 50,
            price: i.product.price,
          })),
          total: summary.total,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Order failed");
      clearCart();
      router.push(`/order-confirmation?id=${data.id}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
      <h1 className="text-2xl font-semibold text-gray-900 mb-8">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="p-4 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">{error}</div>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <input type="email" required value={form.email} onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="you@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full name</label>
            <input type="text" required value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="Jane Doe" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <input type="text" required value={form.address} onChange={(e) => setForm((f) => ({ ...f, address: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="123 Main St" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input type="text" required value={form.city} onChange={(e) => setForm((f) => ({ ...f, city: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="Karachi" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Postal code</label>
            <input type="text" required value={form.postalCode} onChange={(e) => setForm((f) => ({ ...f, postalCode: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="75500" />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Country</label>
          <input type="text" required value={form.country} onChange={(e) => setForm((f) => ({ ...f, country: e.target.value }))} className="w-full px-4 py-2 border border-gray-300 rounded-lg text-gray-900" placeholder="Pakistan" />
        </div>

        <div className="pt-6 border-t border-gray-200">
          <h3 className="text-sm font-semibold text-gray-900 mb-4">Order summary</h3>
          <ul className="space-y-2 mb-4">
            {items.map((item) => (
              <li key={`${item.productId}-${item.size}`} className="flex justify-between text-sm text-gray-700">
                <span>{item.product.name} × {item.quantity} ({item.size})</span>
                <span>{formatPrice(item.product.price * item.quantity)}</span>
              </li>
            ))}
          </ul>

          <div className="space-y-1 pt-2 border-t border-gray-100 mb-4">
            <div className="flex justify-between text-sm text-gray-500">
              <span>Subtotal</span>
              <span>{formatPrice(summary.subtotal)}</span>
            </div>
            {summary.bundleDiscount > 0 && (
              <div className="flex justify-between text-sm text-green-600 font-medium">
                <span>{summary.bundleLabel}</span>
                <span>-{formatPrice(summary.bundleDiscount)}</span>
              </div>
            )}
            {summary.subscriberDiscount > 0 && (
              <div className="flex justify-between text-sm text-green-600 font-medium">
                <span>Welcome Discount (5%)</span>
                <span>-{formatPrice(summary.subscriberDiscount)}</span>
              </div>
            )}
            <div className="flex justify-between text-sm text-gray-500">
              <span>Delivery</span>
              <span>{summary.delivery > 0 ? formatPrice(summary.delivery) : "FREE"}</span>
            </div>
          </div>

          <p className="flex justify-between text-lg font-bold text-gray-900">Total <span>{formatPrice(summary.total)}</span></p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link href="/cart" className="flex-1 text-center py-3 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50">Back to cart</Link>
          <button type="submit" disabled={loading} className="flex-1 py-3 rounded-lg bg-xscents-amber text-white font-semibold hover:bg-xscents-gold disabled:opacity-50">
            {loading ? "Placing order…" : "Place order"}
          </button>
        </div>
      </form>
    </div>
  );
}
