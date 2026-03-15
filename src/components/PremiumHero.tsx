"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import PerfumeScene from "./3d/PerfumeBottle3D";

export function PremiumHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const textRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Initial state
            gsap.set(".hero-title-line span", { y: 100, opacity: 0 });
            gsap.set(".hero-tagline", { opacity: 0, scale: 0.9 });

            // Animate lines
            gsap.to(".hero-title-line span", {
                y: 0,
                opacity: 1,
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.out",
                delay: 0.5,
            });

            // Animate tagline
            gsap.to(".hero-tagline", {
                opacity: 1,
                scale: 1,
                duration: 2,
                ease: "expo.out",
                delay: 1.5,
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative min-h-screen bg-white flex flex-col justify-center overflow-hidden"
        >
            {/* Background Decor */}
            <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-xscents-champagne/20 to-transparent pointer-events-none" />
            <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-xscents-gold/5 blur-[120px] rounded-full pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full grid grid-cols-1 lg:grid-cols-2 items-center gap-12 pt-20">

                {/* Left Side: Text */}
                <div className="z-10 text-center lg:text-left">
                    <p className="hero-tagline text-xs uppercase tracking-[0.5em] text-xscents-gold mb-6 font-semibold">
                        Maison de Parfum
                    </p>

                    <div className="hero-title font-display text-5xl sm:text-7xl md:text-8xl text-xscents-charcoal leading-tight mb-8">
                        <div className="hero-title-line overflow-hidden">
                            <span className="block">Olfactory</span>
                        </div>
                        <div className="hero-title-line overflow-hidden text-xscents-gold">
                            <span className="block italic">Excellence</span>
                        </div>
                    </div>

                    <p className="hero-tagline text-lg text-xscents-charcoal/60 font-light max-w-lg mx-auto lg:mx-0 mb-10 leading-relaxed">
                        Precision-crafted scents for the discerning individual. Experience the intersection of ancient heritage and modern sophistication.
                    </p>

                    <div className="hero-tagline flex flex-col sm:flex-row items-center gap-6 justify-center lg:justify-start">
                        <button className="px-10 py-5 bg-xscents-charcoal text-white font-semibold tracking-widest uppercase hover:bg-xscents-gold transition-all duration-500 rounded-sm shadow-xl">
                            Explore Curation
                        </button>
                        <button className="px-10 py-5 border border-xscents-gold/30 text-xscents-gold font-semibold tracking-widest uppercase hover:bg-xscents-gold/5 transition-all duration-500 rounded-sm">
                            The Ritual
                        </button>
                    </div>
                </div>

                {/* Right Side: 3D Bottle */}
                <div className="relative w-full h-[500px] lg:h-[700px] flex items-center justify-center">
                    <div className="absolute inset-0 z-0">
                        <PerfumeScene />
                    </div>

                    {/* Decorative Ring */}
                    <div className="absolute w-72 h-72 border border-xscents-champagne/30 rounded-full animate-pulse-soft pointer-events-none" />
                    <div className="absolute w-[400px] h-[400px] border border-xscents-gold/10 rounded-full animate-float pointer-events-none" />
                </div>

            </div>

            {/* Decorative Text */}
            <div className="absolute bottom-10 left-10 hidden lg:block overflow-hidden h-6">
                <span className="text-[10px] text-xscents-charcoal/20 whitespace-nowrap uppercase tracking-[1.5em] font-medium">
                    MAISON DE PARFUM • PARIS • LONDON • NEW YORK
                </span>
            </div>
        </section>
    );
}
