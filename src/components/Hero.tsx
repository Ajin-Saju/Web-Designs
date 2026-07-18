"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.15 },
    },
  };

  const itemVariants = {
    hidden: { y: 48, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
    },
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-[68px] overflow-hidden"
    >
      {/* Full-bleed grid layout */}
      <div className="w-full max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-0 items-center min-h-[calc(100vh-68px)] relative z-10">

        {/* ── Left: Text Column ── */}
        <motion.div
          className="lg:col-span-6 xl:col-span-5 flex flex-col justify-center py-20 lg:py-0 pr-0 lg:pr-12"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Label pill */}
          <motion.div variants={itemVariants} className="flex items-center gap-3 mb-6">
            <span className="w-6 h-[2px]" style={{ background: "#D2FF00" }} />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-400">
              AI Virtual Stylist · v2.0
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            variants={itemVariants}
            className="text-[clamp(4rem,10vw,8rem)] leading-[0.88] text-white mb-8"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, textTransform: "uppercase" }}
          >
            DRESS<br />
            SMARTER.<br />
            <span style={{ color: "#D2FF00" }}>LOOK</span><br />
            <span style={{ color: "#D2FF00" }}>BETTER.</span>
          </motion.h1>

          {/* Body copy */}
          <motion.p
            variants={itemVariants}
            className="text-zinc-400 text-sm md:text-base max-w-sm mb-10 font-medium leading-relaxed"
          >
            Your AI-powered wardrobe. Scan, organise, and virtually try on outfits curated for your style and body — every single day.
          </motion.p>

          {/* CTA row */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start gap-3">
            <a href="#collections" className="btn-neon">
              Explore Styles
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <a href="#try-on" className="btn-outline">
              Virtual Try-On
            </a>
          </motion.div>

          {/* Stats row */}
          <motion.div
            variants={itemVariants}
            className="flex items-center gap-8 mt-12 pt-10 border-t border-white/[0.07]"
          >
            {[
              { stat: "2M+", label: "Outfits Scanned" },
              { stat: "99.8%", label: "Fit Accuracy" },
              { stat: "50k+", label: "Active Wardrobes" },
            ].map(({ stat, label }) => (
              <div key={label} className="flex flex-col gap-1">
                <span
                  className="text-2xl leading-none"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, color: "#D2FF00" }}
                >
                  {stat}
                </span>
                <span className="text-[10px] font-bold tracking-widest uppercase text-zinc-500">{label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── Right: Image Column ── */}
        <div className="lg:col-span-6 xl:col-span-7 relative h-[500px] lg:h-screen lg:max-h-[900px] flex items-center justify-end">

          {/* Main fashion image with Scroll-Driven Exploded View and 3D Screen-Space Masking */}
          <motion.div
            className="w-full h-full relative"
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            
          {/* Main fashion image - Elegant Mannequin scanner overlay */}
          <motion.div
            className="w-[280px] md:w-[360px] h-[450px] md:h-[580px] rounded-[30px] border border-white/10 overflow-hidden relative glass-panel shadow-[0_20px_50px_rgba(0,0,0,0.6)] mx-auto"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-20 rounded-[30px]" />
            <img
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=800"
              alt="Luxury Editorial Fashion Model"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 ease-out scale-105 hover:scale-100"
              loading="eager"
            />
            <motion.div
              className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#D2FF00] to-transparent z-10 shadow-[0_0_15px_#D2FF00]"
              initial={{ top: "0%" }}
              animate={{ top: "100%" }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
  
          </motion.div>

          {/* Floating stat chips */}
          {/* AI badge */}
          <motion.div
            className="absolute top-[12%] left-4 lg:left-[-20px] z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.9, duration: 0.7 }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3 border border-white/10 bg-[#111112]/90 backdrop-blur-md"
              style={{ borderLeft: "3px solid #D2FF00" }}
            >
              <Sparkles className="w-4 h-4" style={{ color: "#D2FF00" }} />
              <div className="flex flex-col">
                <span className="text-white text-xs font-bold tracking-wider uppercase">AI Stylist</span>
                <span className="text-zinc-500 text-[10px]">Active · Analysing</span>
              </div>
            </div>
          </motion.div>

          {/* Outfit match chip */}
          <motion.div
            className="absolute bottom-[18%] left-4 lg:left-[-20px] z-20"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.1, duration: 0.7 }}
          >
            <div
              className="flex items-center gap-3 px-4 py-3 border border-white/10 bg-[#111112]/90 backdrop-blur-md"
              style={{ borderLeft: "3px solid #D2FF00" }}
            >
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#D2FF00" }}
              />
              <div className="flex flex-col">
                <span className="text-white text-xs font-bold tracking-wider uppercase">Fit Match</span>
                <span style={{ color: "#D2FF00" }} className="text-xs font-bold">99.8% Perfect</span>
              </div>
            </div>
          </motion.div>

          {/* Floating watch card */}
          <motion.div
            className="absolute top-[30%] right-4 z-20"
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="border border-white/10 bg-[#111112]/90 backdrop-blur-md p-2 flex flex-col items-center gap-2 w-[100px]">
              <div className="w-14 h-14 overflow-hidden border border-white/10">
                <img
                  src="https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&q=80&w=200"
                  alt="Watch"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <span
                className="text-[9px] font-black tracking-widest uppercase"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "#D2FF00" }}
              >
                Horology
              </span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.a
        href="#collections"
        aria-label="Scroll down"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.span
          className="text-[9px] font-bold tracking-[0.25em] uppercase text-zinc-600 group-hover:text-zinc-300 transition-colors"
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        >
          Scroll
        </motion.span>

        {/* Pill */}
        <div
          className="relative w-5 h-9 border flex items-start justify-center pt-1.5 group-hover:border-[#D2FF00]/60 transition-colors duration-300"
          style={{ borderColor: "rgba(255,255,255,0.15)", borderRadius: "100px" }}
        >
          <motion.div
            className="w-1 h-1 rounded-full"
            style={{ background: "#D2FF00", boxShadow: "0 0 6px #D2FF00" }}
            animate={{ y: [0, 16, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Chevrons */}
        <div className="flex flex-col items-center">
          {[0, 1].map((i) => (
            <motion.svg
              key={i}
              width="12"
              height="7"
              viewBox="0 0 12 7"
              fill="none"
              animate={{ opacity: [0.2, 1, 0.2], y: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.18 }}
            >
              <path d="M1 1L6 6L11 1" stroke="#D2FF00" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          ))}
        </div>
      </motion.a>
    </section>
  );
}
