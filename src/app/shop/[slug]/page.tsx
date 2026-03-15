"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ProductImage } from "@/components/ProductImage";
import { useCartStore } from "@/lib/store";
import { formatPrice, getSaveAmount } from "@/lib/format";
import { getApiBase } from "@/lib/api";

export default function ProductPage({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const [product, setProduct] = useState<any | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const addItem = useCartStore((s) => s.addItem);
  const setFlyState = useCartStore((s) => s.setFlyState);
  const [added, setAdded] = useState(false);
  const [size, setSize] = useState<"30ml" | "50ml" | "100ml">("50ml");
  const addButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${getApiBase()}/products/${slug}/`);
        if (!res.ok) throw new Error("Not found");
        const data = await res.json();
        setProduct(data);
      } catch (e) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [slug]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Loading product…</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl text-gray-900">Product not found</h1>
          <Link
            href="/"
            className="text-xscents-amber hover:underline mt-4 inline-block"
          >
            Back to shop
          </Link>
        </div>
      </div>
    );
  }

  const onSale = product.compareAtPrice != null && product.compareAtPrice > product.price;
  const saveAmount = onSale && product.compareAtPrice != null ? getSaveAmount(product.compareAtPrice, product.price) : 0;

  const handleAddToCart = () => {
    const rect = addButtonRef.current?.getBoundingClientRect();
    addItem(product, 1, size);
    if (rect) {
      setFlyState({
        from: { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 },
        productName: product.name,
      });
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2500);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <Link href="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-xscents-amber text-sm mb-8">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
        Back to shop
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div className="relative aspect-[3/4] max-h-[70vh] rounded-lg overflow-hidden bg-gray-100">
          <ProductImage product={product} className="w-full h-full" />
          {onSale && (
            <span className="absolute top-2 left-2 bg-red-500 text-white text-xs font-semibold px-2 py-0.5 rounded">Sale</span>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold text-xscents-amber uppercase tracking-wider mb-2">{product.category}</p>
          <h1 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-2">{product.name}</h1>
          <p className="text-gray-600 mb-4">{product.tagline}</p>
          <p className="text-gray-700 leading-relaxed mb-8">{product.description}</p>

          <div className="mb-6">
            <p className="text-sm font-medium text-gray-700 mb-2">Size</p>
            <div className="flex gap-2">
              {(["30ml", "50ml", "100ml"] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium ${size === s ? "bg-xscents-amber text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 mb-4">
            {onSale ? (
              <>
                <span className="text-lg text-gray-400 line-through">{formatPrice(product.compareAtPrice!)}</span>
                <span className="text-2xl font-semibold text-gray-900">{formatPrice(product.price)}</span>
                <span className="text-sm text-green-600 font-medium">Save {formatPrice(saveAmount)}</span>
              </>
            ) : (
              <span className="text-2xl font-semibold text-gray-900">{formatPrice(product.price)}</span>
            )}
          </div>
          <button
            ref={addButtonRef}
            type="button"
            onClick={handleAddToCart}
            className={`px-8 py-4 rounded-lg font-semibold ${added ? "bg-green-600 text-white" : "bg-xscents-amber text-white hover:bg-xscents-gold"}`}
          >
            {added ? "Added to cart ✓" : "Add to cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
