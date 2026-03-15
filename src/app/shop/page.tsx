"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { ProductCardElyscents } from "@/components/ProductCardElyscents";
import type { Product } from "@/types";
import { getApiBase } from "@/lib/api";

const categories: { value: Product["category"] | "all"; label: string }[] = [
  { value: "all", label: "All" },
  { value: "woody", label: "Woody" },
  { value: "floral", label: "Floral" },
  { value: "fresh", label: "Fresh" },
  { value: "oriental", label: "Oriental" },
  { value: "citrus", label: "Citrus" },
  { value: "unisex", label: "Unisex" },
];

export default function ShopPage() {
  const [category, setCategory] = useState<Product["category"] | "all">("all");
  const [sort, setSort] = useState<"name" | "price-asc" | "price-desc">("name");
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await fetch(`${getApiBase()}/products/`);
        if (!res.ok) throw new Error("Failed to load products");
        const data = await res.json();
        setProducts(data);
      } catch (e) {
        setError("Unable to load products right now.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const filtered = useMemo(() => {
    let list =
      category === "all"
        ? [...products]
        : products.filter((p) => p.category === category);
    if (sort === "name") list.sort((a, b) => a.name.localeCompare(b.name));
    if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price);
    return list;
  }, [category, sort, products]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-2xl font-semibold text-gray-900">All Perfumes</h1>
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-3 py-1.5 rounded-full text-sm ${category === cat.value ? "bg-xscents-amber text-white" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as typeof sort)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700"
          >
            <option value="name">Name</option>
            <option value="price-asc">Price (low to high)</option>
            <option value="price-desc">Price (high to low)</option>
          </select>
        </div>
      </div>

      {loading && (
        <p className="text-center text-gray-500 py-16">Loading perfumes…</p>
      )}
      {error && !loading && (
        <p className="text-center text-red-500 py-16">{error}</p>
      )}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((product) => (
              <ProductCardElyscents key={product.id} product={product} />
            ))}
          </div>
          {filtered.length === 0 && (
            <p className="text-center text-gray-500 py-16">
              No fragrances in this category yet.
            </p>
          )}
        </>
      )}
    </div>
  );
}
