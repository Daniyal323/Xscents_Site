"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, X, ChevronRight, RefreshCw, MessageCircle } from "lucide-react";
import { getApiBase } from "@/lib/api";

const QUIZ_STEPS = [
  {
    id: "identity",
    question: "Who shall this scent represent?",
    options: [
      { label: "HOMME", gender: "men" },
      { label: "FEMME", gender: "women" },
      { label: "L'UNISEX", gender: "unisex" },
    ],
  },
  {
    id: "aura",
    question: "Select the desired aura.",
    options: [
      { label: "NOCTURNAL & OUD", collections: ["oud-collection"] },
      { label: "ETHEREAL & FRESH", collections: ["unisex"] },
      { label: "ROMANTIC & FLORAL", collections: ["women"] },
      { label: "STATUESQUE & BOLD", collections: ["best-seller"] },
    ],
  },
];

export function AiScentChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [done, setDone] = useState(false);
  const [products, setProducts] = useState<any[]>([]);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`${getApiBase()}/products/`);
        if (!res.ok) return;
        setProducts(await res.json());
      } catch (err) { }
    };
    load();
  }, []);

  const reset = () => {
    setStep(0);
    setAnswers({});
    setDone(false);
  };

  const handleOption = (opt: any) => {
    const newAnswers = {
      gender: opt.gender ?? answers.gender,
      collections: [...(answers.collections || []), ...(opt.collections || [])],
    };
    setAnswers(newAnswers);
    if (step < QUIZ_STEPS.length - 1) setStep(step + 1);
    else setDone(true);
  };

  const recommended = done && products.length > 0 ? products[0] : null; // Simplified logic for demo

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(!open)}
        className="w-14 h-14 rounded-full bg-xscents-gold text-xscents-black shadow-[0_10px_40px_-10px_rgba(197,160,89,0.5)] flex items-center justify-center border border-xscents-pearl/20"
      >
        {open ? <X size={24} /> : <Sparkles size={24} />}
      </motion.button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="absolute bottom-20 right-0 w-80 md:w-96 glass-dark border border-xscents-gold/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="p-6 border-b border-xscents-gold/10 bg-xscents-gold/5 flex justify-between items-center">
              <div>
                <h3 className="font-display italic text-lg text-xscents-pearl">Scent Concierge</h3>
                <p className="text-[10px] tracking-widest text-xscents-gold uppercase font-semibold">Artificial Intelligence</p>
              </div>
              <Sparkles size={16} className="text-xscents-gold animate-pulse" />
            </div>

            <div className="p-6 min-h-[300px] flex flex-col">
              {!done ? (
                <div className="flex-1">
                  <p className="text-sm text-xscents-pearl/60 mb-8 font-body leading-relaxed italic">
                    &quot;Allow me to curate a selection of fine fragrances tailored to your preference.&quot;
                  </p>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-xscents-gold mb-4 font-semibold">
                    Step {step + 1} of {QUIZ_STEPS.length}
                  </p>
                  <h4 className="text-xl font-display text-xscents-pearl mb-6">{QUIZ_STEPS[step].question}</h4>
                  <div className="space-y-3">
                    {QUIZ_STEPS[step].options.map((opt) => (
                      <button
                        key={opt.label}
                        onClick={() => handleOption(opt)}
                        className="w-full p-4 rounded-xl border border-xscents-gold/10 bg-xscents-pearl/5 text-left text-sm text-xscents-pearl hover:bg-xscents-gold/10 hover:border-xscents-gold/30 transition-all group flex justify-between items-center"
                      >
                        {opt.label}
                        <ChevronRight size={14} className="text-xscents-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : recommended && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex-1 flex flex-col items-center text-center">
                  <div className="w-20 h-20 rounded-full bg-xscents-gold/10 flex items-center justify-center mb-6 border border-xscents-gold/20">
                    <Sparkles size={32} className="text-xscents-gold" />
                  </div>
                  <p className="text-[10px] tracking-widest text-xscents-gold uppercase mb-2">Your Bespoke Selection</p>
                  <h4 className="text-2xl font-display italic text-xscents-pearl mb-2">{recommended.name}</h4>
                  <p className="text-sm text-xscents-pearl/50 mb-8 italic">The ultimate expression of your selection.</p>

                  <Link
                    href={`/shop/${recommended.slug}`}
                    className="w-full py-4 bg-xscents-gold text-xscents-black text-xs tracking-widest font-semibold uppercase hover:bg-xscents-pearl transition-colors"
                  >
                    View Recommendation
                  </Link>
                  <button onClick={reset} className="mt-6 flex items-center gap-2 text-[10px] tracking-widest text-xscents-pearl/30 hover:text-xscents-gold uppercase transition-colors">
                    <RefreshCw size={10} /> Reset Selection
                  </button>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}


