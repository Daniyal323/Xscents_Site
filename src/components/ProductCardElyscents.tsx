"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ProductImage } from "@/components/ProductImage";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/types";
import { ShoppingBag } from "lucide-react";

interface ProductCardElyscentsProps {
  product: Product;
}

export function ProductCardElyscents({ product }: ProductCardElyscentsProps) {
  const dealDiscount = product.deal_discount;
  const originalPrice = product.price;
  const currentPrice = dealDiscount ? originalPrice * (1 - dealDiscount / 100) : originalPrice;
  const onSale = dealDiscount || (product.compare_at_price != null && product.compare_at_price > product.price);
  const displayComparePrice = dealDiscount ? originalPrice : product.compare_at_price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, ease: [0.19, 1, 0.22, 1] }}
      className="group relative bg-white/50 p-4 transition-all duration-700"
    >
      <Link href={`/shop/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden mb-6 bg-[#f8f8f8]">
          <ProductImage
            product={product}
            className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-105"
          />

          {/* Minimalist Sale Indicator */}
          {onSale && (
            <div className="absolute top-0 right-0 p-4 overflow-hidden z-10">
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                className="flex flex-col items-end"
              >
                <span className="block text-[8px] font-bold tracking-[0.3em] uppercase text-xscents-gold border-b border-xscents-gold/30 pb-1">
                  {dealDiscount ? `${dealDiscount}% OFF` : "Exclusive Premiere"}
                </span>
                {dealDiscount && (
                  <span className="text-[7px] tracking-[0.2em] uppercase text-xscents-gold/60 mt-1 font-medium">Limited Deal</span>
                )}
              </motion.div>
            </div>
          )}

          {/* Senior Hover Reveal */}
          <div className="absolute inset-0 bg-xscents-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <button className=" luxury-button scale-75 whitespace-nowrap">
              Quick View
            </button>
          </div>
        </div>

        {/* Editorial Content */}
        <div className="flex flex-col items-start text-left space-y-2">
          <div className="flex w-full justify-between items-baseline">
            <p className="text-[9px] uppercase tracking-[0.5em] text-xscents-gold font-bold">
              {product.category}
            </p>
            <span className="text-xs font-light text-xscents-charcoal/40">
              {product.size_ml}ml
            </span>
          </div>

          <h3 className="text-xl font-display text-xscents-charcoal group-hover:text-xscents-gold transition-colors duration-500 leading-tight">
            {product.name}
          </h3>

          <p className="text-[11px] text-xscents-charcoal/40 line-clamp-1 italic font-light">
            {product.tagline}
          </p>

          <div className="pt-2 flex items-center gap-3">
            <span className="text-sm font-medium text-xscents-charcoal tracking-wide">
              {formatPrice(currentPrice)}
            </span>
            {onSale && displayComparePrice && (
              <span className="text-[10px] text-xscents-charcoal/30 line-through decoration-xscents-gold/30">
                {formatPrice(displayComparePrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
