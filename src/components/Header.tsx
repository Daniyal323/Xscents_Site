"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartStore } from "@/lib/store";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X, User, ArrowRight } from "lucide-react";
import { getApiBase } from "@/lib/api";

export function Header() {
  const pathname = usePathname();
  const { totalItems, setCartOpen, token, setToken } = useCartStore((s) => ({
    totalItems: s.totalItems(),
    setCartOpen: s.setCartOpen,
    token: s.token,
    setToken: s.setToken,
  }));
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [allProducts, setAllProducts] = useState<any[]>([]);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const fetchSettings = useCartStore((s) => s.fetchSettings);

  useEffect(() => {
    setMounted(true);
    fetchSettings(getApiBase());
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [fetchSettings]);

  // Pre-fetch products for instant search
  useEffect(() => {
    fetch(`${getApiBase()}/products/`)
      .then((r) => r.json())
      .then(setAllProducts)
      .catch(() => { });
  }, []);

  // Filter results as user types
  useEffect(() => {
    if (!searchQuery.trim()) { setSearchResults([]); return; }
    const q = searchQuery.toLowerCase();
    setSearchResults(
      allProducts.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.tagline?.toLowerCase().includes(q) ||
          p.description?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q)
      ).slice(0, 6)
    );
  }, [searchQuery, allProducts]);

  const openSearch = () => {
    setSearchOpen(true);
    setTimeout(() => searchInputRef.current?.focus(), 100);
  };

  const closeSearch = () => {
    setSearchOpen(false);
    setSearchQuery("");
    setSearchResults([]);
  };

  // Close search on Escape key
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => { if (e.key === "Escape") closeSearch(); };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 ${scrolled ? "bg-white/95 backdrop-blur-xl border-b border-gray-100 py-4 shadow-sm" : "bg-transparent py-8"
          }`}
      >
        <div className="max-w-[1800px] mx-auto px-6 md:px-12 flex items-center justify-between">

          {/* Left: Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            <Link href="/collections/all" className="text-[11px] uppercase tracking-[0.3em] hover:text-xscents-gold transition-colors font-body text-xscents-charcoal">SHOP ALL</Link>
            <Link href="/collections/men" className="text-[11px] uppercase tracking-[0.3em] hover:text-xscents-gold transition-colors font-body text-xscents-charcoal">HOMME</Link>
            <Link href="/collections/women" className="text-[11px] uppercase tracking-[0.3em] hover:text-xscents-gold transition-colors font-body text-xscents-charcoal">FEMME</Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button className="lg:hidden text-xscents-charcoal" onClick={() => setMobileOpen(true)}>
            <Menu size={24} />
          </button>

          {/* Center: Logo */}
          <div className="absolute left-1/2 -translate-x-1/2">
            <Link href="/" className="flex flex-col items-center">
              <span className="font-display text-3xl md:text-4xl tracking-[0.2em] font-medium italic transition-colors text-xscents-charcoal">XSCENTS</span>
              <span className="text-[8px] tracking-[0.8em] text-xscents-gold -mt-1 uppercase font-bold">MAISON DE PARFUM</span>
            </Link>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-6 md:gap-8">
            <button
              onClick={openSearch}
              className="hidden md:block hover:text-xscents-gold transition-colors text-xscents-charcoal"
              title="Search"
            >
              <Search size={20} />
            </button>
            {token ? (
              <div className="relative group hidden md:block">
                <button
                  className="hover:text-xscents-gold transition-colors text-xscents-charcoal"
                  title="Account"
                >
                  <User size={20} className="text-xscents-gold" />
                </button>
                <div className="absolute right-0 top-full pt-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
                  <div className="bg-white shadow-xl border border-xscents-gold/10 p-4 min-w-[160px] rounded-sm">
                    <p className="text-[10px] tracking-widest uppercase text-xscents-charcoal/40 mb-3 font-bold">Authenticated</p>
                    <button
                      onClick={() => setToken(null)}
                      className="w-full text-left text-xs uppercase tracking-widest text-xscents-charcoal hover:text-xscents-gold transition-colors pb-1"
                    >
                      Log out
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <Link href="/login" className="hidden md:block hover:text-xscents-gold transition-colors text-xscents-charcoal" title="Log in">
                <User size={20} />
              </Link>
            )}
            <button
              onClick={() => setCartOpen(true)}
              className="relative hover:text-xscents-gold transition-colors text-xscents-charcoal"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {mounted && totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 rounded-full bg-xscents-gold text-[8px] font-bold text-white flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Search Overlay */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] bg-xscents-black/90 backdrop-blur-md flex flex-col"
          >
            <div className="max-w-3xl mx-auto w-full px-6 pt-24 pb-8 flex-1 flex flex-col">
              {/* Search Input */}
              <div className="relative flex items-center border-b-2 border-xscents-gold/30 focus-within:border-xscents-gold transition-colors mb-10">
                <Search size={24} className="text-xscents-gold mr-4 flex-shrink-0" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search fragrances, collections…"
                  className="flex-1 bg-transparent text-2xl text-xscents-pearl placeholder-xscents-pearl/30 outline-none py-4 font-display italic"
                />
                <button onClick={closeSearch} className="text-xscents-pearl/50 hover:text-xscents-gold transition-colors ml-4">
                  <X size={24} />
                </button>
              </div>

              {/* Results */}
              {searchQuery && (
                <div>
                  {searchResults.length > 0 ? (
                    <>
                      <p className="text-[10px] tracking-[0.4em] uppercase text-xscents-gold mb-6">
                        {searchResults.length} result{searchResults.length !== 1 ? "s" : ""}
                      </p>
                      <ul className="space-y-2">
                        {searchResults.map((product) => (
                          <li key={product.id}>
                            <Link
                              href={`/shop/${product.slug}`}
                              onClick={closeSearch}
                              className="flex items-center justify-between p-4 border border-xscents-gold/10 hover:border-xscents-gold/40 hover:bg-xscents-pearl/5 transition-all rounded-sm group"
                            >
                              <div>
                                <p className="text-xscents-pearl font-display italic text-lg group-hover:text-xscents-gold transition-colors">
                                  {product.name}
                                </p>
                                <p className="text-xscents-pearl/40 text-xs tracking-widest uppercase mt-1">
                                  {product.category} · {product.gender} · Rs {product.price}
                                </p>
                              </div>
                              <ArrowRight size={16} className="text-xscents-gold opacity-0 group-hover:opacity-100 transition-opacity" />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : (
                    <div className="text-center py-16">
                      <p className="font-display italic text-2xl text-xscents-pearl/30">No fragrances found</p>
                      <p className="text-xscents-pearl/20 text-sm mt-2">Try a different keyword</p>
                    </div>
                  )}
                </div>
              )}

              {/* Quick Links when no search */}
              {!searchQuery && (
                <div>
                  <p className="text-[10px] tracking-[0.4em] uppercase text-xscents-gold mb-6">Quick Links</p>
                  <div className="flex flex-wrap gap-3">
                    {["New Arrivals", "Best Sellers", "Oud Collection", "For Her", "For Him"].map((label) => (
                      <Link
                        key={label}
                        href={`/collections/${label.toLowerCase().replace(/ /g, "-")}`}
                        onClick={closeSearch}
                        className="px-5 py-2 border border-xscents-gold/20 text-xscents-pearl/60 hover:border-xscents-gold hover:text-xscents-gold transition-all text-sm uppercase tracking-widest rounded-sm"
                      >
                        {label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-xscents-black p-8 flex flex-col"
          >
            <div className="flex justify-between items-center mb-16">
              <span className="font-display italic text-2xl text-xscents-pearl">XSCENTS</span>
              <button className="text-xscents-pearl" onClick={() => setMobileOpen(false)}>
                <X size={32} />
              </button>
            </div>

            {/* Mobile Search */}
            <div className="flex items-center border-b border-xscents-gold/20 mb-10 pb-4">
              <Search size={16} className="text-xscents-gold mr-3" />
              <input
                type="text"
                placeholder="Search fragrances…"
                className="flex-1 bg-transparent text-xscents-pearl placeholder-xscents-pearl/30 outline-none text-sm"
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setMobileOpen(false);
                  openSearch();
                }}
              />
            </div>

            <nav className="flex flex-col gap-8">
              {[
                { label: "SHOP ALL", href: "/collections/all" },
                { label: "HOMME", href: "/collections/men" },
                { label: "FEMME", href: "/collections/women" },
                { label: "OUD COLLECTION", href: "/collections/oud-collection" },
                { label: "CRAZY DEALS", href: "/collections/crazy-deals" },
              ].map(({ label, href }) => (
                <Link
                  key={label}
                  href={href}
                  className="text-2xl font-display italic text-xscents-pearl/80 hover:text-xscents-gold transition-colors border-b border-xscents-gold/10 pb-4"
                  onClick={() => setMobileOpen(false)}
                >
                  {label}
                </Link>
              ))}
              {token ? (
                <button
                  onClick={() => {
                    setToken(null);
                    setMobileOpen(false);
                  }}
                  className="text-2xl text-left font-display italic text-xscents-gold hover:text-white transition-colors border-b border-xscents-gold/10 pb-4"
                >
                  LOG OUT
                </button>
              ) : (
                <Link
                  href="/login"
                  className="text-2xl font-display italic text-xscents-pearl/80 hover:text-xscents-gold transition-colors border-b border-xscents-gold/10 pb-4"
                  onClick={() => setMobileOpen(false)}
                >
                  LOG IN / JOIN
                </Link>
              )}
            </nav>

            <div className="mt-auto pt-8 border-t border-xscents-gold/10">
              <Link href="/login" className="text-xscents-gold tracking-widest uppercase text-xs" onClick={() => setMobileOpen(false)}>ACCOUNT</Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
