"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ShoppingBag, Menu, X } from "lucide-react";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Collections", href: "#collections" },
  { name: "Virtual Try-On", href: "#try-on" },
  { name: "Gallery", href: "#gallery" },
  { name: "About", href: "#about" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        isScrolled
          ? "bg-[#111112]/90 backdrop-blur-lg border-b border-white/[0.07]"
          : "bg-transparent border-b border-transparent"
      }`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between h-[68px]">

        {/* Logo — wordmark style */}
        <a href="#home" className="flex items-center gap-2 group">
          {/* Yellow racing stripe */}
          <span
            className="block w-[3px] h-7 group-hover:h-9 transition-all duration-300"
            style={{ background: "#D2FF00" }}
          />
          <span
            className="text-white tracking-[0.05em] text-lg leading-none"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900 }}
          >
            HUE<span style={{ color: "#D2FF00" }}>&</span>FIT
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative text-xs font-bold tracking-[0.12em] text-zinc-400 hover:text-white uppercase transition-colors duration-200 py-2 group"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#D2FF00] group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="hidden md:flex items-center gap-5">
          <button
            className="text-zinc-500 hover:text-white transition-colors p-1.5"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            className="text-zinc-500 hover:text-white transition-colors p-1.5 relative"
            aria-label="Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span
              className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full"
              style={{ background: "#D2FF00" }}
            />
          </button>

          {/* CTA — sharp neon button */}
          <a
            href="#try-on"
            className="btn-neon text-xs px-5 py-2.5"
          >
            Explore Looks
          </a>
        </div>

        {/* Mobile hamburger */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-x-0 top-[68px] bg-[#111112]/98 backdrop-blur-xl border-b border-white/[0.07] z-40 p-6 flex flex-col gap-5 md:hidden"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-bold tracking-[0.12em] uppercase text-zinc-300 hover:text-white border-b border-white/5 pb-4 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <div className="flex items-center justify-between pt-2">
              <div className="flex gap-4">
                <Search className="w-4 h-4 text-zinc-500" />
                <ShoppingBag className="w-4 h-4 text-zinc-500" />
              </div>
              <a
                href="#try-on"
                className="btn-neon text-xs px-5 py-2.5"
                onClick={() => setMobileMenuOpen(false)}
              >
                Explore Looks
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
