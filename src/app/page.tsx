"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import type { Product } from "@/types";
import { ProductCardElyscents } from "@/components/ProductCardElyscents";
import { DealsSlider } from "@/components/DealsSlider";
import { CustomerReviewsSlider } from "@/components/CustomerReviewsSlider";
import { HeroSlider } from "@/components/HeroSlider";
import { SectionalBanner } from "@/components/SectionalBanner";
import { getApiBase } from "@/lib/api";

function SectionHeading({
  title,
  subtitle,
  viewHref,
  viewLabel,
}: {
  title: string;
  subtitle?: string;
  viewHref: string;
  viewLabel: string;
}) {
  return (
    <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 px-4">
      <div className="max-w-2xl">
        <h2 className="text-5xl md:text-8xl font-display text-xscents-charcoal leading-none mb-4">{title}</h2>
        {subtitle && <p className="text-lg md:text-xl text-xscents-charcoal/40 font-light italic">{subtitle}</p>}
      </div>
      <Link href={viewHref} className="editorial-underline text-[10px] font-bold tracking-[0.3em] uppercase text-xscents-gold whitespace-nowrap">
        {viewLabel}
      </Link>
    </div>
  );
}

function AsymmetricProductGrid({ items, viewHref }: { items: Product[]; viewHref: string }) {
  const display = items.slice(0, 10);
  return (
    <div className="px-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-12 gap-x-8">
        {display.map((product, idx) => (
          <div key={product.id} className={`${idx % 4 === 0 ? "md:col-span-2 md:row-span-1" : ""}`}>
            <ProductCardElyscents product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [banners, setBanners] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [prodRes, bannerRes] = await Promise.all([
          fetch(`${getApiBase()}/products/`),
          fetch(`${getApiBase()}/banners/`)
        ]);

        if (!prodRes.ok) throw new Error("Failed to load products");
        const prodData = await prodRes.json();
        setProducts(prodData);

        if (bannerRes.ok) {
          const bannerData = await bannerRes.json();
          setBanners(bannerData);
        }
      } catch (e) {
        setError("Unable to load content right now.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const crazyDeals = useMemo(
    () => products.filter((p) => p.collections?.some((c: any) => c.slug === "crazy-deals")),
    [products]
  );
  const bestSellers = useMemo(
    () => products.filter((p) => p.collections?.some((c: any) => c.slug === "best-seller")),
    [products]
  );
  const forHer = useMemo(
    () => products.filter((p) => p.gender === "women"),
    [products]
  );
  const forHim = useMemo(
    () => products.filter((p) => p.gender === "men"),
    [products]
  );
  const oudCollection = useMemo(
    () => products.filter((p) => p.collections?.some((c: any) => c.slug === "oud-collection")),
    [products]
  );

  return (
    <div className="bg-ivory selection:bg-xscents-gold/30">
      {/* Premium Hero Slider (Replaces 3D) */}
      <HeroSlider banners={banners} />

      {/* Crazy Deals */}
      <section className="max-w-[1600px] mx-auto py-32">
        <SectionHeading
          title="Exclusive Offers"
          subtitle="Exceptional compositions, temporarily accessible."
          viewHref="/collections/crazy-deals"
          viewLabel="The Full Collection"
        />
        {loading && <div className="flex justify-center py-20"><div className="w-8 h-8 border-t-2 border-xscents-gold animate-spin rounded-full" /></div>}
        {!loading && !error && (
          <AsymmetricProductGrid items={crazyDeals} viewHref="/collections/crazy-deals" />
        )}
      </section>

      {/* Dynamic Banner: After Crazy Deals */}
      {banners.filter(b => b.location === 'after_crazy_deals' && b.active).map(b => (
        <SectionalBanner key={b.id} banner={b} />
      ))}

      {/* Our Story Editorial */}
      <section className="py-40 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative aspect-[4/5] bg-ivory"
          >
            <Image
              src="https://images.unsplash.com/photo-1595425970377-c9703cf48b6d?auto=format&fit=crop&q=80&w=1000"
              alt="Perfume Craftsmanship"
              fill
              className="object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute -bottom-10 -right-10 w-64 h-80 hidden lg:block bg-xscents-gold/10 p-2">
              <div className="w-full h-full relative">
                <Image
                  src="https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=400"
                  alt="Detail"
                  fill
                  className="object-cover"
                />
              </div>
            </div>
          </motion.div>
          <div className="space-y-10">
            <span className="text-[10px] font-bold tracking-[0.5em] text-xscents-gold uppercase">L&apos;Art de Vivre</span>
            <h3 className="text-5xl md:text-7xl font-display leading-[0.9]">Crafting Invisible Masterpieces</h3>
            <p className="text-xl text-xscents-charcoal/50 font-light leading-relaxed italic">
              &quot;A perfume is like a piece of clothing, a message, a way of presenting oneself, a costume that differs according to the woman/man who wears it.&quot;
            </p>
            <p className="text-base text-xscents-charcoal/70 font-light leading-relaxed max-w-md">
              Our Maison was born from a desire to return to the roots of high-perfumery. Each scent is curated in Grasse, aged in French oak, and bottled with the precision of a diamond-cutter.
            </p>
            <button className="luxury-button">Our Process</button>
          </div>
        </div>
      </section>

      {/* Legacy Favorites */}
      <section className="max-w-[1600px] mx-auto py-32">
        <SectionHeading
          title="Legacy"
          subtitle="Masterpieces that defined a generation."
          viewHref="/collections/best-seller-perfumes"
          viewLabel="Discover Best Sellers"
        />
        {!loading && !error && (
          <AsymmetricProductGrid items={bestSellers} viewHref="/collections/best-seller-perfumes" />
        )}
      </section>

      {/* Gender Collections Asymmetric Grid */}
      <section className="py-32 grid md:grid-cols-2">
        {/* Women */}
        <div className="bg-[#FAF9F6] p-12 md:p-24 border-r border-xscents-gold/5">
          <SectionHeading title="For Her" viewHref="/collections/women" viewLabel="The Edit" />
          <div className="grid grid-cols-2 gap-4">
            {forHer.slice(0, 4).map(p => <ProductCardElyscents key={p.id} product={p} />)}
          </div>
        </div>
        {/* Men */}
        <div className="bg-white p-12 md:p-24">
          <SectionHeading title="For Him" viewHref="/collections/men" viewLabel="The Edit" />
          <div className="grid grid-cols-2 gap-4">
            {forHim.slice(0, 4).map(p => <ProductCardElyscents key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Dynamic Banner: After Women Section */}
      {banners.filter(b => b.location === 'after_women' && b.active).map(b => (
        <SectionalBanner key={b.id} banner={b} />
      ))}

      {/* Oud Collection: High Impact Black */}
      <section className="py-40 bg-xscents-charcoal text-white overflow-hidden relative">
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <SectionHeading
            title="Oud Mystique"
            subtitle="Deep, dark, and profoundly ancient."
            viewHref="/collections/oud-collection"
            viewLabel="Discover Oud"
          />
          {!loading && !error && (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
              {oudCollection.slice(0, 10).map((product) => (
                <ProductCardElyscents key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
        {/* Abstract background element */}
        <div className="absolute top-0 right-[-10%] w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent skew-x-[-20deg]" />
      </section>

      {/* Dynamic Banner: After Oud Collection */}
      {banners.filter(b => b.location === 'after_oud' && b.active).map(b => (
        <SectionalBanner key={b.id} banner={b} />
      ))}

      {/* Our Product Collections - tiles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24">
        <h2 className="text-3xl md:text-5xl font-display text-xscents-charcoal mb-10 text-center uppercase tracking-widest">Fragrance Families</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          <Link href="/collections/new-arrivals" className="group block relative aspect-square overflow-hidden bg-white border border-xscents-champagne shadow-sm hover:shadow-xl transition-all">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[10px] font-bold text-xscents-gold uppercase tracking-[0.4em] mb-4">New Arrivals</span>
              <p className="font-display text-2xl text-xscents-charcoal group-hover:text-xscents-gold transition-colors">The Latest</p>
            </div>
          </Link>
          <Link href="/collections/men" className="group block relative aspect-square overflow-hidden bg-white border border-xscents-champagne shadow-sm hover:shadow-xl transition-all">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[10px] font-bold text-xscents-gold uppercase tracking-[0.4em] mb-4">Masculine</span>
              <p className="font-display text-2xl text-xscents-charcoal group-hover:text-xscents-gold transition-colors">Men&apos;s Edit</p>
            </div>
          </Link>
          <Link href="/collections/women" className="group block relative aspect-square overflow-hidden bg-white border border-xscents-champagne shadow-sm hover:shadow-xl transition-all">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[10px] font-bold text-xscents-gold uppercase tracking-[0.4em] mb-4">Feminine</span>
              <p className="font-display text-2xl text-xscents-charcoal group-hover:text-xscents-gold transition-colors">Women&apos;s Edit</p>
            </div>
          </Link>
          <Link href="/collections/unisex" className="group block relative aspect-square overflow-hidden bg-white border border-xscents-champagne shadow-sm hover:shadow-xl transition-all">
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <span className="text-[10px] font-bold text-xscents-gold uppercase tracking-[0.4em] mb-4">Versatile</span>
              <p className="font-display text-2xl text-xscents-charcoal group-hover:text-xscents-gold transition-colors">Unisex Art</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Customers are saying - rating + comments slider */}
      <CustomerReviewsSlider />

      {/* Our Retail Outlets */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12 border-t border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Our Retail Outlets</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900">Mega Outlet</h3>
            <p className="mt-2 text-sm text-gray-600">A219 Gulshan Block 3, KDA Market Near to Florish Saloon, Karachi</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900">Ocean Mall</h3>
            <p className="mt-2 text-sm text-gray-600">Shop no 219, second Floor at Ocean Mall</p>
          </div>
          <div className="p-4 border border-gray-200 rounded-lg">
            <h3 className="font-semibold text-gray-900">North Walk</h3>
            <p className="mt-2 text-sm text-gray-600">Kiosk No.: FF-01, Phase 1, First Floor NorthWalk Mall Karachi</p>
          </div>
        </div>
      </section>

    </div>
  );
}
