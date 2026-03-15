"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote } from "lucide-react";

const REVIEWS = [
  {
    id: "1",
    text: "The Midnight Oud is a masterpiece. It captures a depth and complexity rarely found in contemporary perfumery. A truly distinguished scent.",
    author: "MARCUS VERRE",
    rating: 5,
  },
  {
    id: "2",
    text: "The presentation alone is worth the investment. Dew Bloom is light, ethereal, yet persists throughout the day with grace.",
    author: "ELARA VANCE",
    rating: 5,
  },
  {
    id: "3",
    text: "Meticulously crafted. The scent profile evolves beautifully over several hours. It’s not just a perfume; it’s an experience.",
    author: "JULIAN DANE",
    rating: 5,
  },
];

export function CustomerReviewsSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % REVIEWS.length), 8000);
    return () => clearInterval(t);
  }, []);

  return (
    <section className="bg-white py-32 border-t border-xscents-champagne/40 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center">

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-center"
        >
          <Quote size={40} className="text-xscents-gold/10" />
        </motion.div>

        <div className="relative h-[250px] md:h-[200px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={REVIEWS[index].id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.8, ease: "circOut" }}
              className="absolute inset-0"
            >
              <blockquote className="text-2xl md:text-3xl font-display text-xscents-charcoal leading-relaxed mb-10">
                &ldquo;{REVIEWS[index].text}&rdquo;
              </blockquote>
              <cite className="text-[10px] tracking-[0.4em] uppercase text-xscents-gold font-bold not-italic">
                — {REVIEWS[index].author}
              </cite>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Indicators */}
        <div className="flex justify-center gap-4 mt-12">
          {REVIEWS.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              className={`h-[1px] transition-all duration-700 ${i === index ? "w-12 bg-xscents-gold" : "w-4 bg-xscents-charcoal/10"
                }`}
              aria-label={`View review ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
