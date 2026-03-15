"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, RefreshCw, ChevronRight } from "lucide-react";

const QUESTIONS = [
  {
    id: "vibe",
    question: "Which atmosphere do you seek?",
    options: [
      { label: "NOCTURNAL & OUD", category: "oriental" },
      { label: "ETHEREAL & LIGHT", category: "fresh" },
      { label: "BOUQUET & ROMANCE", category: "floral" },
      { label: "MYSTICAL & WOODED", category: "woody" },
    ],
  },
  {
    id: "occasion",
    question: "Define the setting.",
    options: [
      { label: "GALA & SOIRÉE", category: "oriental" },
      { label: "DAILY ELEGANCE", category: "unisex" },
      { label: "MORNING RITUAL", category: "citrus" },
      { label: "PRIVATE ENCOUNTER", category: "floral" },
    ],
  },
];

export function ScentFinder() {
  const [step, setStep] = useState(0);
  const [choices, setChoices] = useState<string[]>([]);
  const isDone = step >= QUESTIONS.length;

  const handleChoose = (category: string) => {
    setChoices([...choices, category]);
    if (step < QUESTIONS.length - 1) setStep(step + 1);
    else setStep(QUESTIONS.length);
  };

  return (
    <section className="py-32 bg-xscents-black relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/4 w-[1px] h-full bg-xscents-gold/5" />
      <div className="absolute top-0 right-1/4 w-[1px] h-full bg-xscents-gold/5" />

      <div className="max-w-[1800px] mx-auto px-6 md:px-12 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6 mb-20"
          >
            <span className="text-[10px] uppercase tracking-[0.5em] text-xscents-gold font-body font-semibold">Discovery Ritual</span>
            <h2 className="text-4xl md:text-6xl font-display italic text-xscents-pearl leading-tight">
              Unveil Your <span className="text-xscents-gold">Olfactory Signature</span>
            </h2>
          </motion.div>

          <AnimatePresence mode="wait">
            {!isDone ? (
              <motion.div
                key={QUESTIONS[step].id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.8, ease: "circOut" }}
                className="space-y-12"
              >
                <div className="space-y-4">
                  <p className="text-[10px] tracking-[0.3em] uppercase text-xscents-gold/50 font-semibold">Inquiry {step + 1}</p>
                  <h3 className="text-2xl md:text-3xl font-display text-xscents-pearl italic">{QUESTIONS[step].question}</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl mx-auto">
                  {QUESTIONS[step].options.map((opt) => (
                    <button
                      key={opt.label}
                      onClick={() => handleChoose(opt.category)}
                      className="group p-8 border border-xscents-gold/10 hover:border-xscents-gold/40 transition-all duration-500 bg-xscents-pearl/5 flex items-center justify-between"
                    >
                      <span className="text-xs tracking-[0.3em] uppercase text-xscents-pearl group-hover:text-xscents-gold transition-colors">{opt.label}</span>
                      <ChevronRight size={14} className="text-xscents-gold opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0" />
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-10"
              >
                <div className="inline-block p-12 border border-xscents-gold/20 relative bg-xscents-gold/5">
                  <div className="absolute -top-3 -left-3 w-6 h-6 border-t border-l border-xscents-gold" />
                  <div className="absolute -bottom-3 -right-3 w-6 h-6 border-b border-r border-xscents-gold" />
                  <p className="text-[10px] tracking-[0.4em] uppercase text-xscents-gold mb-4">A Match Has Been Found</p>
                  <h3 className="text-4xl md:text-5xl font-display italic text-xscents-pearl mb-4">L&apos;ÉLIXIR NOIR</h3>
                  <p className="text-sm text-xscents-pearl/50 italic mb-8 max-w-sm mx-auto">A profound meditation on shadow and light, crafted for those who define their own path.</p>
                  <Link href="/shop/elixir-noir" className="group flex items-center justify-center gap-4 text-xscents-gold tracking-[0.3em] uppercase text-xs font-semibold hover:gap-6 transition-all duration-500">
                    Discover The Scent <ArrowRight size={16} />
                  </Link>
                </div>
                <button onClick={() => { setStep(0); setChoices([]); }} className="flex items-center gap-2 mx-auto text-[10px] tracking-widest text-xscents-pearl/30 hover:text-xscents-gold uppercase transition-colors">
                  <RefreshCw size={10} /> Restart Ritual
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
