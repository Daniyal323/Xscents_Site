"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { getApiBase } from "@/lib/api";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

const FALLBACK_SLIDES = [
  {
    id: "1",
    title: "Oud Essentials",
    subtitle: "The definitive collection of eastern luxury.",
    cta_text: "Discover Oud",
    cta_url: "/collections/oud-collection",
    image_url: "https://images.unsplash.com/photo-1541643600914-78b084683601?auto=format&fit=crop&q=80&w=1920&h=600",
    color: "#c5a059",
  },
  {
    id: "2",
    title: "The Signature Set",
    subtitle: "Four Masterpieces. One unforgettable bundle.",
    cta_text: "Shop Bundles",
    cta_url: "/collections/crazy-deals",
    image_url: "https://images.unsplash.com/photo-1594035910387-fea47794261f?auto=format&fit=crop&q=80&w=1920&h=600",
    color: "#d4af37",
  },
];

interface DealsSliderProps {
  banners?: any[];
}

export function DealsSlider({ banners: externalBanners }: DealsSliderProps) {
  const [index, setIndex] = useState(0);
  const [slides, setSlides] = useState<any[]>(FALLBACK_SLIDES);
  const [loading, setLoading] = useState(!externalBanners);

  useEffect(() => {
    if (externalBanners) {
      const heroBanners = externalBanners.filter((b: any) => b.location === "hero" && b.active);
      if (heroBanners.length > 0) {
        setSlides(heroBanners);
      }
      setLoading(false);
      return;
    }
    const load = async () => {
      try {
        const res = await fetch(`${getApiBase()}/banners/`);
        if (!res.ok) return;
        const data = await res.json();
        if (Array.isArray(data)) {
          const heroBanners = data.filter((b: any) => b.location === "hero" && b.active);
          if (heroBanners.length > 0) {
            setSlides(heroBanners);
          }
        }
      } catch (err) {
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [externalBanners]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 8000);
    return () => clearInterval(t);
  }, [slides.length]);

  if (loading) return <div className="h-[500px] bg-ivory animate-pulse" />;

  return (
    <section className="relative w-full overflow-hidden bg-ivory py-12 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative h-[400px] md:h-[600px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={slides[index].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="relative w-full h-full flex flex-col md:flex-row items-center gap-12"
          >
            {/* Image side */}
            <div className="relative w-full md:w-1/2 h-full order-2 md:order-1 overflow-hidden rounded-sm">
              <div className="relative aspect-[4/5] overflow-hidden bg-gray-100 flex-shrink-0 w-full h-full">
                <Image
                  src={slides[index].image_url || "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=400"}
                  alt={slides[index].title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-ivory/20 to-transparent" />
            </div>

            {/* Text side */}
            <div className="w-full md:w-1/2 flex flex-col justify-center order-1 md:order-2 space-y-6">
              <span className="text-xs uppercase tracking-[0.4em] text-xscents-gold font-semibold">
                Special Collection
              </span>
              <h2 className="text-4xl md:text-6xl lg:text-7xl font-display text-xscents-charcoal leading-tight">
                {slides[index].title}
              </h2>
              {slides[index].subtitle && (
                <p className="text-lg text-xscents-charcoal/60 font-light max-w-sm leading-relaxed">
                  {slides[index].subtitle}
                </p>
              )}
              <Link
                href={slides[index].cta_url || "/"}
                className="inline-block self-start px-10 py-4 bg-xscents-charcoal text-white tracking-[0.2em] uppercase text-xs font-semibold hover:bg-xscents-gold transition-all duration-300"
              >
                {slides[index].cta_text || "Explore Now"}
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === i ? "bg-xscents-gold w-8" : "bg-xscents-gold/20"
                  }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
