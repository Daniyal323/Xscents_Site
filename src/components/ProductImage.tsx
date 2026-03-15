"use client";

import { useState } from "react";
import Image from "next/image";
import type { Product } from "@/types";
import { Sparkles } from "lucide-react";

interface ProductImageProps {
  product: Product;
  index?: number;
  className?: string;
  priority?: boolean;
}

export function ProductImage({ product, className = "", priority = false }: ProductImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const hasImage = !!product.image_url && !hasError;

  return (
    <div
      className={`relative bg-ivory flex items-center justify-center overflow-hidden border border-xscents-gold/5 ${className}`}
    >
      {hasImage ? (
        <>
          <Image
            src={product.image_url}
            alt={product.name}
            fill
            className={`object-cover transition-all duration-1000 ${isLoading ? "scale-110 blur-sm opacity-50" : "scale-100 blur-0 opacity-100"
              } group-hover:scale-110`}
            priority={priority}
            onLoadingComplete={() => setIsLoading(false)}
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-ivory/50">
              <div className="w-6 h-6 border-2 border-xscents-gold/20 border-t-xscents-gold rounded-full animate-spin" />
            </div>
          )}
        </>
      ) : (
        <>
          {/* Decorative Editorial Fallback */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-xscents-gold/10 via-transparent to-transparent opacity-50" />
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(var(--xscents-gold) 0.5px, transparent 0.5px)', backgroundSize: '24px 24px' }} />

          <div className="relative z-10 flex flex-col items-center gap-2">
            <Sparkles size={32} className="text-xscents-gold opacity-30" />
            <span className="font-display italic text-4xl text-xscents-charcoal opacity-10 select-none">
              {product.name.charAt(0)}
            </span>
          </div>
        </>
      )}

      {/* Luxury Border Overlay */}
      <div className="absolute inset-4 border border-xscents-gold/5 pointer-events-none" />
    </div>
  );
}
