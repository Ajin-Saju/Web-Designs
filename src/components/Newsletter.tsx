"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail("");
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-10">
      <motion.div
        className="max-w-7xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Full-bleed panel */}
        <div
          className="relative overflow-hidden p-10 md:p-16 border border-white/[0.07]"
          style={{ background: "#161617" }}
        >
          {/* Neon yellow left accent stripe */}
          <div
            className="absolute top-0 left-0 bottom-0 w-[3px]"
            style={{ background: "linear-gradient(to bottom, #D2FF00, transparent)" }}
          />

          {/* Neon glow blob */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full blur-[100px] pointer-events-none"
            style={{ background: "rgba(210,255,0,0.06)" }}
          />

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10">
            {/* Left: Text */}
            <div className="flex flex-col gap-4 max-w-lg">
              <div className="flex items-center gap-3">
                <span className="w-6 h-[2px]" style={{ background: "#D2FF00" }} />
                <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500">
                  Hue &amp; Fit Briefings
                </span>
              </div>
              <h2
                className="text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.9] text-white"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, textTransform: "uppercase" }}
              >
                Stay Curated.<br />
                <span style={{ color: "#D2FF00" }}>Subscribe.</span>
              </h2>
              <p className="text-zinc-500 text-sm leading-relaxed max-w-sm">
                Weekly notes on editorial collections and virtual simulation updates. No spam — only architectural styling metrics.
              </p>
            </div>

            {/* Right: Form */}
            <div className="w-full md:w-auto md:min-w-[400px]">
              <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  required
                  className="glass-input w-full px-5 py-4 text-sm font-medium"
                  style={{ borderRadius: 0 }}
                />
                <button
                  type="submit"
                  className="btn-neon w-full justify-center py-4"
                >
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>

              <div className="h-6 mt-3">
                {subscribed && (
                  <motion.span
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs font-bold tracking-widest uppercase"
                    style={{ color: "#D2FF00" }}
                  >
                    ✓ &nbsp;You've joined Hue &amp; Fit Curation
                  </motion.span>
                )}
              </div>

              <p className="text-zinc-700 text-[10px] tracking-wide mt-2">
                <Sparkles className="w-2.5 h-2.5 inline mr-1" style={{ color: "#D2FF00" }} />
                No spam. Unsubscribe anytime.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
