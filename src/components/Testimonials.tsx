"use client";

import React from "react";
import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";

const reviews = [
  {
    name: "Aria Sterling",
    role: "Editorial Curation Director",
    quote: "The virtual staging mechanics on Hue & Fit feel completely fluid. It bridges the gap between high-end digital design and material luxury. An absolute masterpiece in UI styling.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Marcus Vane",
    role: "Senior Accessories Designer",
    quote: "The spatial visual overlays capture light transitions beautifully. Hue & Fit sets a new standard for luxury digital fashion — nothing else comes close.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
  },
  {
    name: "Elena Rostova",
    role: "Creative Consultant & Stylist",
    quote: "The 3D parallax offsets make compiling outfits feel immersive. It behaves more like a high-end interactive showroom than a web catalog.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
  },
];

export default function Testimonials() {
  return (
    <section id="about" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">

      {/* Header */}
      <div className="mb-14">
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px]" style={{ background: "#D2FF00" }} />
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500">
            Client Endorsements
          </span>
        </div>
        <h2
          className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-white"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, textTransform: "uppercase" }}
        >
          Tastemaker<br />
          <span style={{ color: "#D2FF00" }}>Reviews</span>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {reviews.map((rev, index) => (
          <motion.div
            key={rev.name}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.8, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="group"
          >
            <div
              className="h-full flex flex-col justify-between p-8 border border-white/[0.06] transition-all duration-400 group-hover:border-[#D2FF00]/20 relative"
              style={{ background: "#161617" }}
            >
              {/* Yellow left stripe on hover */}
              <div
                className="absolute top-0 left-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: "#D2FF00" }}
              />

              <div className="space-y-5">
                {/* Quote icon + Stars */}
                <div className="flex items-center justify-between">
                  <Quote className="w-6 h-6" style={{ color: "rgba(210,255,0,0.3)" }} />
                  <div className="flex gap-0.5">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-3 h-3" style={{ color: "#D2FF00", fill: "#D2FF00" }} />
                    ))}
                  </div>
                </div>

                {/* Quote text */}
                <p className="text-zinc-400 text-sm leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              {/* Author */}
              <div className="flex items-center gap-4 mt-8 pt-6 border-t border-white/[0.05]">
                <div className="w-10 h-10 overflow-hidden border border-white/10 shrink-0">
                  <img
                    src={rev.avatar}
                    alt={rev.name}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white tracking-wide">{rev.name}</h4>
                  <span className="text-[10px] text-zinc-600 font-semibold tracking-wider block mt-0.5 uppercase">
                    {rev.role}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
