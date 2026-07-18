"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUp, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="w-full border-t border-white/[0.06] py-12 px-6 md:px-10 relative overflow-hidden" style={{ background: "#111112" }}>

      {/* Top divider — neon yellow gradient */}
      <div className="max-w-7xl mx-auto mb-12">
        <motion.div
          className="h-[1px] w-full"
          style={{ background: "linear-gradient(90deg, transparent, #D2FF00 40%, #D2FF00 60%, transparent)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8 z-10 relative">

        {/* Brand */}
        <div className="flex flex-col items-center md:items-start gap-3">
          <a href="#home" className="flex items-center gap-2 group">
            <span className="block w-[3px] h-6" style={{ background: "#D2FF00" }} />
            <span
              className="text-white text-xl leading-none"
              style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, letterSpacing: "0.04em" }}
            >
              HUE<span style={{ color: "#D2FF00" }}>&</span>FIT
            </span>
          </a>
          <span className="text-[11px] text-zinc-600 font-medium tracking-wider">
            © 2026 Hue &amp; Fit Corp. All rights reserved.
          </span>
        </div>

        {/* Nav links */}
        <div className="flex flex-wrap justify-center gap-6 text-[10px] font-black tracking-[0.15em] text-zinc-500">
          {["Home", "Collections", "Virtual Try-On", "Gallery", "About"].map((label) => (
            <a
              key={label}
              href={`#${label.toLowerCase().replace(/ /g, "-")}`}
              className="hover:text-white transition-colors uppercase"
            >
              {label}
            </a>
          ))}
        </div>

        {/* Socials + scroll-to-top */}
        <div className="flex items-center gap-4">
          {[
            { Icon: Instagram, label: "Instagram" },
            { Icon: Twitter, label: "Twitter" },
          ].map(({ Icon, label }) => (
            <a
              key={label}
              href="#"
              aria-label={label}
              className="w-9 h-9 border border-white/[0.07] flex items-center justify-center text-zinc-500 hover:border-[#D2FF00]/40 hover:text-[#D2FF00] transition-all duration-300"
            >
              <Icon className="w-3.5 h-3.5" />
            </a>
          ))}

          <button
            onClick={scrollToTop}
            className="w-9 h-9 flex items-center justify-center text-black font-bold transition-all duration-300 hover:opacity-80"
            style={{ background: "#D2FF00" }}
            title="Scroll to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Subtle ambient glow */}
      <div
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[400px] h-[80px] rounded-full blur-[60px] pointer-events-none -z-10"
        style={{ background: "rgba(210,255,0,0.04)" }}
      />
    </footer>
  );
}
