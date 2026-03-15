"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

interface BannerProps {
    banner: {
        title: string;
        subtitle?: string;
        cta_text?: string;
        cta_url?: string;
        image_url: string;
        image_mobile_url?: string;
    };
    theme?: "light" | "dark";
}

export function SectionalBanner({ banner, theme = "light" }: BannerProps) {
    const isDark = theme === "dark";

    return (
        <section className="relative w-full h-[300px] md:h-[450px] overflow-hidden my-12 md:my-20">
            {/* Background Image */}
            <div className="absolute inset-0">
                <Image
                    src={banner.image_url}
                    alt={banner.title}
                    fill
                    className="object-cover"
                    priority={false}
                />
                {/* Overlay */}
                <div className={`absolute inset-0 ${isDark ? "bg-black/40" : "bg-ivory/20"}`} />
            </div>

            <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center items-start">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-xl"
                >
                    <h2 className="text-3xl md:text-5xl font-display text-white mb-4 drop-shadow-lg">
                        {banner.title}
                    </h2>
                    {banner.subtitle && (
                        <p className="text-lg md:text-xl text-white/90 font-light mb-8 drop-shadow-md">
                            {banner.subtitle}
                        </p>
                    )}
                    {banner.cta_text && (
                        <Link
                            href={banner.cta_url || "/"}
                            className="inline-block px-8 py-4 bg-white text-xscents-black font-semibold tracking-widest uppercase hover:bg-xscents-gold hover:text-white transition-all duration-300 rounded-sm"
                        >
                            {banner.cta_text}
                        </Link>
                    )}
                </motion.div>
            </div>
        </section>
    );
}
