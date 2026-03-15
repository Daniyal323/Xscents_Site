"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Mail, Sparkles, ArrowRight } from "lucide-react";
import { getApiBase } from "@/lib/api";

export function EmailPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [email, setEmail] = useState("");
    const [submitted, setSubmitted] = useState(false);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        // Check if user has already seen the popup or is already subscribed
        const hasSeen = localStorage.getItem("xscents_popup_seen");
        const isSubscribed = localStorage.getItem("xscents_discount_applied");

        if (!hasSeen && !isSubscribed) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 3000); // 3 seconds delay
            return () => clearTimeout(timer);
        }
    }, []);

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem("xscents_popup_seen", "true");
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const res = await fetch(`${getApiBase()}/newsletter/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email }),
            });

            if (res.ok) {
                setSubmitted(true);
                localStorage.setItem("xscents_discount_applied", "5PERCENT");
                localStorage.setItem("xscents_popup_seen", "true");
                // Hide after 3 seconds on success
                setTimeout(() => setIsOpen(false), 3000);
            }
        } catch (err) {
            console.error("Newsletter error", err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-xscents-black/80 backdrop-blur-sm"
                        onClick={handleClose}
                    />

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="relative w-full max-w-lg bg-white overflow-hidden rounded-sm shadow-2xl"
                    >
                        {/* Close Button */}
                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 text-xscents-charcoal/40 hover:text-xscents-gold transition-colors z-10"
                        >
                            <X size={24} />
                        </button>

                        <div className="flex flex-col md:flex-row h-full">
                            {/* Left Side: Image/Design */}
                            <div className="hidden md:block w-1/3 bg-xscents-charcoal relative overflow-hidden">
                                <div className="absolute inset-0 opacity-20">
                                    <div className="w-full h-full bg-[radial-gradient(circle_at_center,_var(--xscents-gold)_0%,_transparent_70%)]" />
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Sparkles className="text-xscents-gold w-12 h-12 animate-pulse" />
                                </div>
                            </div>

                            {/* Right Side: Content */}
                            <div className="flex-1 p-8 md:p-12 text-center md:text-left">
                                {!submitted ? (
                                    <>
                                        <h2 className="font-display italic text-3xl text-xscents-charcoal mb-2">Welcome to Maison Xscents</h2>
                                        <p className="text-xscents-gold text-[10px] tracking-[0.4em] uppercase mb-6 font-bold">Exclusive Premiere</p>

                                        <p className="text-xscents-charcoal/70 text-sm leading-relaxed mb-8">
                                            Join our private list for seasonal launches, olfactory insights, and enjoy <span className="text-xscents-gold font-bold">5% OFF</span> your first order.
                                        </p>

                                        <form onSubmit={handleSubmit} className="space-y-4">
                                            <div className="relative">
                                                <input
                                                    type="email"
                                                    required
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="Your email address"
                                                    className="w-full bg-xscents-pearl/30 border border-xscents-gold/10 px-4 py-4 pr-12 text-sm outline-none focus:border-xscents-gold/50 transition-colors italic"
                                                />
                                                <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-xscents-gold/40" size={18} />
                                            </div>
                                            <button
                                                type="submit"
                                                disabled={loading}
                                                className="w-full bg-xscents-charcoal text-white py-4 text-[10px] tracking-[0.3em] uppercase font-bold hover:bg-xscents-gold transition-all flex items-center justify-center gap-3 group"
                                            >
                                                {loading ? "Processing..." : (
                                                    <>
                                                        Claim My Invitation <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                                                    </>
                                                )}
                                            </button>
                                        </form>

                                        <p className="mt-6 text-[9px] text-xscents-charcoal/30 uppercase tracking-widest leading-loose">
                                            By signing up you agree to receive communications from Maison Xscents.
                                        </p>
                                    </>
                                ) : (
                                    <div className="py-12 flex flex-col items-center justify-center animate-in fade-in zoom-in duration-500">
                                        <div className="w-16 h-16 bg-xscents-gold/10 rounded-full flex items-center justify-center mb-6">
                                            <Sparkles className="text-xscents-gold" size={32} />
                                        </div>
                                        <h2 className="font-display italic text-3xl text-xscents-charcoal mb-4">You&apos;re Invited</h2>
                                        <p className="text-xscents-charcoal/70 text-sm leading-relaxed mb-8 text-center">
                                            Welcome to the Maison. Your 5% discount will be automatically applied at checkout.
                                        </p>
                                        <div className="bg-xscents-gold/5 border border-xscents-gold/20 px-8 py-4 rounded-sm">
                                            <span className="text-xscents-gold font-mono tracking-widest text-lg font-bold">XSCENTS05</span>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
