"use client";

import React from "react";
import { motion } from "framer-motion";
import { Heart, MessageSquare, ArrowUpRight } from "lucide-react";

interface LookItem {
  id: string;
  image: string;
  category: string;
  title: string;
  likes: string;
  comments: string;
}

const trendingLooks: LookItem[] = [
  {
    id: "look-1",
    image: "/img/abinand_casual.jpeg",
    category: "Minimalist",
    title: "Relaxed Everyday Knitwear & Structured Denim",
    likes: "2.4k",
    comments: "142",
  },
  {
    id: "look-2",
    image: "/img/shyama_casual.jpeg",
    category: "High-End Streetwear",
    title: "Contemporary Oversized Silhouette & Styling",
    likes: "4.8k",
    comments: "389",
  },
  {
    id: "look-3",
    image: "/img/lashmi.jpeg",
    category: "Avant-Garde",
    title: "Sleek Editorial Drapes & Clean Lines",
    likes: "1.9k",
    comments: "98",
  },
  {
    id: "look-4",
    image: "/img/abinand_formal.jpeg",
    category: "Bespoke Formal",
    title: "Tailored Blazer & Premium Evening Attire",
    likes: "3.1k",
    comments: "211",
  },
  {
    id: "look-5",
    image: "/img/abinand_2.jpeg",
    category: "Casual Elegance",
    title: "Textured Monochromatic Fall Coordinates",
    likes: "6.2k",
    comments: "542",
  },
  {
    id: "look-6",
    image: "/img/askln.jpeg",
    category: "Minimalist",
    title: "Effortless Knit Wrap & Tailored Trousers",
    likes: "2.8k",
    comments: "155",
  },
];

export default function Trending() {
  return (
    <section id="gallery" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-8">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="w-8 h-[2px]" style={{ background: "#D2FF00" }} />
            <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500">
              Inspirational Edit
            </span>
          </div>
          <h2
            className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-white"
            style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, textTransform: "uppercase" }}
          >
            Trending<br />
            <span style={{ color: "#D2FF00" }}>Looks</span>
          </h2>
        </div>
        <div className="flex flex-col gap-4 items-start md:items-end">
          <p className="text-zinc-500 text-sm max-w-xs text-left md:text-right leading-relaxed">
            Curated styling references from digital fit campaigns. Structural forms and tone pairings selected by our creative community.
          </p>
          <a
            href="#try-on"
            className="flex items-center gap-2 text-xs font-black tracking-[0.12em] uppercase transition-colors group"
            style={{ color: "#D2FF00" }}
          >
            Try a Look
            <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4 [column-fill:_balance] w-full">
        {trendingLooks.map((look, idx) => (
          <motion.div
            key={look.id}
            className="break-inside-avoid w-full group relative mb-4"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.7, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
          >
            <div
              className="overflow-hidden border border-white/[0.06] transition-all duration-400 group-hover:border-[#D2FF00]/30"
              style={{ background: "#161617" }}
            >
              {/* Image */}
              <div className="relative overflow-hidden w-full">
                <img
                  src={look.image}
                  alt={look.title}
                  className="w-full h-auto object-cover max-h-[600px] transition-all duration-700 ease-out group-hover:scale-[1.04] grayscale-[20%] group-hover:grayscale-0"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#161617] via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-500" />

                {/* Neon left edge on hover */}
                <div
                  className="absolute top-0 left-0 w-[3px] h-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "#D2FF00" }}
                />

                {/* Category Badge — sharp, neon */}
                <span
                  className="absolute top-3 left-3 text-[9px] font-black tracking-[0.18em] uppercase px-2.5 py-1"
                  style={{
                    background: "#D2FF00",
                    color: "#111112",
                    fontFamily: "'Barlow Condensed', sans-serif",
                  }}
                >
                  {look.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="text-sm font-bold text-white leading-snug mb-4 group-hover:text-[#D2FF00] transition-colors duration-300"
                >
                  {look.title}
                </h3>

                {/* Metadata */}
                <div className="flex items-center justify-between text-xs text-zinc-600 font-bold border-t border-white/[0.05] pt-4">
                  <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                    <Heart className="w-3.5 h-3.5 group-hover:text-[#D2FF00] transition-colors" />
                    <span>{look.likes}</span>
                  </div>
                  <div className="flex items-center gap-1.5 hover:text-white transition-colors cursor-pointer">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{look.comments}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

    </section>
  );
}
