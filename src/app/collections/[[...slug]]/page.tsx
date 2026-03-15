"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ProductCardElyscents } from "@/components/ProductCardElyscents";
import { getApiBase } from "@/lib/api";

const COLLECTION_MAP: Record<string, { title: string; apiFilter: { collection?: string; gender?: string } }> = {
  "crazy-deals": {
    title: "Crazy Deals",
    apiFilter: { collection: "crazy-deals" },
  },
  "best-seller-perfumes": {
    title: "Best Seller Perfumes",
    apiFilter: { collection: "best-seller" },
  },
  "new-arrivals": {
    title: "New Arrivals",
    apiFilter: { collection: "new-arrivals" },
  },
  men: {
    title: "Perfume For Him",
    apiFilter: { gender: "men" },
  },
  women: {
    title: "Perfume For Her",
    apiFilter: { gender: "women" },
  },
  unisex: {
    title: "Unisex",
    apiFilter: { gender: "unisex" },
  },
  "oud-collection": {
    title: "Oud Collection",
    apiFilter: { collection: "oud-collection" },
  },
};

export default function CollectionPage({ params }: { params: { slug?: string[] } }) {
  const slug = params.slug?.[0];
  const config = slug && COLLECTION_MAP[slug]
    ? COLLECTION_MAP[slug]
    : { title: "All Perfumes", apiFilter: {} };

  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (config.apiFilter.collection) params.set("collection", config.apiFilter.collection);
        if (config.apiFilter.gender) params.set("gender", config.apiFilter.gender);
        const qs = params.toString();
        const res = await fetch(`${getApiBase()}/products/${qs ? `?${qs}` : ""}`);
        if (!res.ok) throw new Error("Failed to load collection");
        const data = await res.json();
        setItems(data);
      } catch (e) {
        setError("Unable to load this collection right now.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [config.apiFilter.collection, config.apiFilter.gender]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-xscents-amber">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/" className="hover:text-xscents-amber">All Perfumes</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{config.title}</span>
      </nav>
      <h1 className="text-3xl font-semibold text-gray-900 mb-8">{config.title}</h1>
      {loading && <p className="text-gray-500 py-12">Loading…</p>}
      {error && !loading && <p className="text-red-500 py-12">{error}</p>}
      {!loading && !error && (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-6">
            {items.map((product) => (
              <ProductCardElyscents key={product.id} product={product} />
            ))}
          </div>
          {items.length === 0 && (
            <p className="text-gray-500 py-12 text-center">
              No products in this collection yet.
            </p>
          )}
        </>
      )}
    </div>
  );
}
