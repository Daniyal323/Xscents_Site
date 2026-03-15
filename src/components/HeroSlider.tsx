"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getApiBase } from "@/lib/api";

interface HeroSliderProps {
    banners?: any[];
}

export function HeroSlider({ banners: externalBanners }: HeroSliderProps) {
    const [index, setIndex] = useState(0);
    const [banners, setBanners] = useState<any[]>([]);
    const [loading, setLoading] = useState(!externalBanners);

    useEffect(() => {
        if (externalBanners) {
            setBanners(externalBanners.filter((b: any) => b.location === "hero" && b.active));
            setLoading(false);
            return;
        }
        const load = async () => {
            try {
                const res = await fetch(`${getApiBase()}/banners/`);
                if (!res.ok) return;
                const data = await res.json();
                // Filter for hero banners
                const heroBanners = data.filter((b: any) => b.location === "hero" && b.active);
                setBanners(heroBanners);
            } catch (err) {
                console.error("Failed to load hero banners", err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, [externalBanners]);

    useEffect(() => {
        if (banners.length <= 1) return;
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % banners.length);
        }, 6000);
        return () => clearInterval(interval);
    }, [banners.length]);

    if (loading) return <div className="h-[70vh] md:h-screen bg-ivory animate-pulse" />;
    if (banners.length === 0) return null;

    const current = banners[index];

    return (
        <section className="relative w-full h-screen overflow-hidden bg-ivory">
            <AnimatePresence mode="wait">
                <motion.div
                    key={current.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.8, ease: [0.19, 1, 0.22, 1] }}
                    className="absolute inset-0 w-full h-full"
                >
                    {/* Ken Burns Background Image */}
                    <div className="relative w-full h-full overflow-hidden">
                        <motion.div
                            initial={{ filter: "blur(10px)" }}
                            animate={{ filter: "blur(0px)" }}
                            transition={{ duration: 2.5, ease: [0.19, 1, 0.22, 1] }}
                            className="absolute inset-0"
                        >
                            <Image
                                src={current.image_url}
                                alt={current.title}
                                fill
                                className="object-cover"
                                priority
                            />
                        </motion.div>
                        {/* Subtle Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-white via-white/10 to-transparent opacity-50" />
                        <div className="absolute inset-0 bg-gradient-to-r from-white/40 via-transparent to-transparent" />
                    </div>

                    {/* Content: Editorial Layout */}
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full px-8 md:px-24">
                            <div className="max-w-4xl">
                                <motion.span
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1, duration: 0.8 }}
                                    className="inline-block text-[10px] font-bold tracking-[0.6em] text-xscents-gold uppercase mb-8"
                                >
                                    The Signature Series &bull; {index + 1} / {banners.length}
                                </motion.span>

                                <h1 className="text-5xl md:text-7xl font-display text-xscents-charcoal mb-8 leading-[0.9] flex flex-wrap gap-x-[0.2em] gap-y-[0.1em]">
                                    {current.title.split(" ").map((word: string, i: number) => (
                                        <span key={i} className="inline-block overflow-hidden pb-2">
                                            <motion.span
                                                initial={{ y: "100%" }}
                                                animate={{ y: 0 }}
                                                transition={{
                                                    delay: 1.2 + (i * 0.1),
                                                    duration: 1.2,
                                                    ease: [0.19, 1, 0.22, 1]
                                                }}
                                                className="inline-block"
                                            >
                                                {word}
                                            </motion.span>
                                        </span>
                                    ))}
                                </h1>

                                <motion.p
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 1.8, duration: 1 }}
                                    className="text-lg md:text-2xl text-xscents-charcoal/60 font-light mb-12 max-w-xl leading-relaxed italic"
                                >
                                    {current.subtitle}
                                </motion.p>

                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 2.2, duration: 1 }}
                                >
                                    <Link
                                        href={current.cta_url || "/shop"}
                                        className="luxury-button"
                                    >
                                        {current.cta_text || "Explore Now"}
                                    </Link>
                                </motion.div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Navigation Bars */}
            {banners.length > 1 && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 z-20">
                    {banners.map((_, i) => (
                        <button
                            key={i}
                            onClick={() => setIndex(i)}
                            className={`h-[2px] transition-all duration-500 ${index === i ? "w-16 bg-xscents-gold" : "w-8 bg-xscents-charcoal/20"
                                }`}
                        />
                    ))}
                </div>
            )}

            {/* Side Arrows */}
            {banners.length > 1 && (
                <>
                    <button
                        onClick={() => setIndex((prev) => (prev - 1 + banners.length) % banners.length)}
                        className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full border border-xscents-gold/20 text-xscents-gold hover:bg-xscents-gold/5 transition-all hidden md:block"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => setIndex((prev) => (prev + 1) % banners.length)}
                        className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-4 rounded-full border border-xscents-gold/20 text-xscents-gold hover:bg-xscents-gold/5 transition-all hidden md:block"
                    >
                        <ChevronRight size={24} />
                    </button>
                </>
            )}
        </section>
    );
}
