"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Instagram, Facebook, Youtube, Send } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-xscents-black text-xscents-pearl border-t border-xscents-gold/10 pt-24 pb-12">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12">

        {/* Top Section: Brand Info & Newsletter */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 mb-24">

          <div className="lg:col-span-4 space-y-8">
            <Link href="/" className="flex flex-col">
              <span className="font-display text-4xl tracking-[0.2em] font-light italic">XSCENTS</span>
              <span className="text-[10px] tracking-[0.8em] text-xscents-gold -mt-1 uppercase">MAISON DE PARFUM</span>
            </Link>
            <p className="font-body text-sm text-xscents-pearl/50 leading-relaxed max-w-sm">
              Defining the olfactory landscape of the modern era. Each scent is a narrative, crafted with the precision of a jeweler and the passion of an artist.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-xscents-pearl/40 hover:text-xscents-gold transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-xscents-pearl/40 hover:text-xscents-gold transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-xscents-pearl/40 hover:text-xscents-gold transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-xscents-gold font-semibold">Collections</h4>
            <ul className="space-y-4 text-sm font-body text-xscents-pearl/40">
              <li><Link href="/collections/all" className="hover:text-xscents-gold transition-colors">Shop All</Link></li>
              <li><Link href="/collections/men" className="hover:text-xscents-gold transition-colors">Pour Homme</Link></li>
              <li><Link href="/collections/women" className="hover:text-xscents-gold transition-colors">Pour Femme</Link></li>
              <li><Link href="/collections/unisex" className="hover:text-xscents-gold transition-colors">L&apos;Unisex</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-6">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-xscents-gold font-semibold">The House</h4>
            <ul className="space-y-4 text-sm font-body text-xscents-pearl/40">
              <li><Link href="/about" className="hover:text-xscents-gold transition-colors">Our Story</Link></li>
              <li><Link href="/process" className="hover:text-xscents-gold transition-colors">The Process</Link></li>
              <li><Link href="/contact" className="hover:text-xscents-gold transition-colors">Maison Contacts</Link></li>
              <li><Link href="/locations" className="hover:text-xscents-gold transition-colors">Boutiques</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-4 space-y-8">
            <h4 className="text-[10px] uppercase tracking-[0.4em] text-xscents-gold font-semibold">Inquiries</h4>
            <p className="font-body text-sm text-xscents-pearl/50">Join the circle. Receive early access to private collections.</p>
            <form className="relative border-b border-xscents-gold/30 pb-4">
              <input
                type="email"
                placeholder="EMAIL ADDRESS"
                className="bg-transparent w-full text-sm tracking-widest outline-none text-xscents-pearl placeholder:text-xscents-pearl/20"
              />
              <button className="absolute right-0 top-0 text-xscents-gold hover:translate-x-1 transition-transform">
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pt-12 border-t border-xscents-gold/5">
          <p className="text-[10px] tracking-[0.2em] text-xscents-pearl/30 uppercase">
            © {new Date().getFullYear()} XSCENTS — ALL RIGHTS RESERVED
          </p>
          <div className="flex gap-10">
            <Link href="/privacy" className="text-[10px] tracking-[0.2em] text-xscents-pearl/30 hover:text-xscents-pearl/60 uppercase">Privacy Policy</Link>
            <Link href="/terms" className="text-[10px] tracking-[0.2em] text-xscents-pearl/30 hover:text-xscents-pearl/60 uppercase">Terms & Conditions</Link>
          </div>
        </div>

      </div>
    </footer>
  );
}
