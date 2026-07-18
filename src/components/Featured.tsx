"use client";

import React from "react";
import { motion } from "framer-motion";
import { Check, Gift, Crown, Gem, Sparkles, Shirt, Cloud, Lightbulb, RefreshCcw, ArrowUpRight } from "lucide-react";

type Plan = {
  id: string;
  Icon: React.ElementType;
  name: string;
  subtitle: string | null;
  price: string;
  period: string | null;
  features: string[];
  tagline: string;
  accent: string;
  badge: string | null;
  featured?: boolean;
};

const plans: Plan[] = [
  {
    id: "free",
    Icon: Gift,
    name: "FREE",
    subtitle: null,
    price: "₹0",
    period: null,
    features: ["50-Item Closet", "Daily Outfit Shuffler", "Weather Match"],
    tagline: "Perfect to get started with smarter dressing.",
    accent: "rgba(255,255,255,0.5)",
    badge: null,
  },
  {
    id: "premium",
    Icon: Crown,
    name: "PREMIUM",
    subtitle: "STYLIST PRO",
    price: "₹199",
    period: "/mo",
    features: ["Unlimited Closet", "Personal Color Scan", "Virtual Try-On (50/mo)", "Smart Travel Packer"],
    tagline: "Your personal stylist, anytime.",
    accent: "#D2FF00",
    badge: "MOST POPULAR",
    featured: true,
  },
  {
    id: "infinite",
    Icon: Gem,
    name: "INFINITE",
    subtitle: "COUTURE",
    price: "₹399",
    period: "/mo",
    features: ["Unlimited Try-Ons", "24/7 AI Styling Chat", "Smart Spending Tracker"],
    tagline: "The ultimate styling experience.",
    accent: "rgba(255,255,255,0.5)",
    badge: null,
  },
];

type BottomFeature = {
  Icon: React.ElementType;
  title: string;
  desc: string;
};

const bottomFeatures: BottomFeature[] = [
  { Icon: Shirt,      title: "DIGITAL WARDROBE",   desc: "Scan. Organise. Own." },
  { Icon: Cloud,      title: "WEATHER-AWARE",       desc: "Outfits that fit every forecast." },
  { Icon: Lightbulb,  title: "SMART SUGGESTIONS",  desc: "Personalised looks, every day." },
  { Icon: RefreshCcw, title: "REDISCOVER & REWEAR", desc: "Love what you own. Wear it more." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] as const },
  }),
};

export default function Featured() {
  return (
    <section id="collections" className="py-28 px-6 md:px-10 max-w-7xl mx-auto">

      {/* Section Header */}
      <motion.div
        className="mb-16"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
      >
        <div className="flex items-center gap-3 mb-4">
          <span className="w-8 h-[2px]" style={{ background: "#D2FF00" }} />
          <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-zinc-500">
            Hue &amp; Fit · AI Virtual Stylist
          </span>
        </div>
        <h2
          className="text-[clamp(3rem,7vw,6rem)] leading-[0.9] text-white mb-4"
          style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900, textTransform: "uppercase" }}
        >
          Choose Your{" "}
          <span style={{ color: "#D2FF00" }}>Style</span>{" "}
          <br className="hidden md:block" />Package
        </h2>
        <p className="text-zinc-500 text-sm md:text-base flex items-center gap-2 max-w-md">
          Smart styling for every closet and lifestyle.
          <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: "#D2FF00" }} />
        </p>
      </motion.div>

      {/* Pricing Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
        {plans.map((plan, i) => (
          <motion.div
            key={plan.id}
            custom={i}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="relative flex flex-col"
            style={{
              background: plan.featured ? "#1c1c00" : "#161617",
              border: plan.featured ? "1.5px solid rgba(210,255,0,0.35)" : "1px solid rgba(255,255,255,0.07)",
              boxShadow: plan.featured ? "0 0 50px rgba(210,255,0,0.08)" : "none",
            }}
          >
            {/* Yellow left-border accent on featured */}
            {plan.featured && (
              <div
                className="absolute left-0 top-0 bottom-0 w-[3px]"
                style={{ background: "#D2FF00" }}
              />
            )}

            {/* Most Popular Badge */}
            {plan.badge && (
              <div
                className="absolute top-0 right-0 text-[9px] font-black tracking-[0.15em] px-3 py-1"
                style={{ background: "#D2FF00", color: "#111112" }}
              >
                {plan.badge}
              </div>
            )}

            {/* Icon + Name */}
            <div className="p-7 pb-5 flex flex-col">
              <div
                className="w-10 h-10 flex items-center justify-center mb-5"
                style={{
                  background: plan.featured ? "rgba(210,255,0,0.12)" : "rgba(255,255,255,0.05)",
                  color: plan.featured ? "#D2FF00" : "rgba(255,255,255,0.5)",
                  border: `1px solid ${plan.featured ? "rgba(210,255,0,0.25)" : "rgba(255,255,255,0.08)"}`,
                }}
              >
                <plan.Icon className="w-5 h-5" />
              </div>
              <div
                className="text-2xl text-white leading-none mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900 }}
              >
                {plan.name}
              </div>
              {plan.subtitle && (
                <div
                  className="text-sm font-black tracking-wider"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", color: "#D2FF00" }}
                >
                  {plan.subtitle}
                </div>
              )}
            </div>

            {/* Price */}
            <div className="px-7 pb-5">
              <div className="flex items-baseline gap-1">
                <span
                  className="text-5xl text-white leading-none"
                  style={{ fontFamily: "'Barlow Condensed', sans-serif", fontWeight: 900 }}
                >
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-zinc-500 text-sm font-medium">{plan.period}</span>
                )}
              </div>
            </div>

            {/* Divider */}
            <div className="mx-7 border-t border-white/[0.06] mb-6" />

            {/* Features */}
            <ul className="px-7 flex flex-col gap-3 flex-1">
              {plan.features.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-zinc-300">
                  <span
                    className="w-4 h-4 flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      background: plan.featured ? "rgba(210,255,0,0.15)" : "rgba(255,255,255,0.06)",
                      color: plan.featured ? "#D2FF00" : "rgba(255,255,255,0.4)",
                    }}
                  >
                    <Check className="w-2.5 h-2.5" strokeWidth={3} />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            {/* Tagline */}
            <div
              className="mx-7 mt-6 px-4 py-3 text-xs text-zinc-500 border-l-2 flex items-center gap-2"
              style={{ borderColor: plan.featured ? "rgba(210,255,0,0.4)" : "rgba(255,255,255,0.1)" }}
            >
              <Sparkles className="w-3 h-3 shrink-0" style={{ color: plan.featured ? "#D2FF00" : "rgba(255,255,255,0.3)" }} />
              {plan.tagline}
            </div>

            {/* CTA */}
            <div className="px-7 py-6">
              <button
                className="w-full py-3 flex items-center justify-center gap-2 text-xs font-black tracking-[0.12em] uppercase transition-all duration-300"
                style={
                  plan.featured
                    ? { background: "#D2FF00", color: "#111112" }
                    : { background: "transparent", border: "1px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.6)" }
                }
              >
                {plan.id === "premium" ? "Get Stylist Pro" : plan.id === "free" ? "Get Started Free" : "Go Infinite"}
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom Feature Strip */}
      <motion.div
        className="mt-12 grid grid-cols-2 md:grid-cols-4 border border-white/[0.07]"
        style={{ background: "#161617" }}
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.2 }}
      >
        {bottomFeatures.map((feat, i) => (
          <div
            key={feat.title}
            className="flex items-start gap-4 p-6 border-r border-b border-white/[0.06] last:border-r-0"
          >
            <div
              className="w-8 h-8 flex items-center justify-center shrink-0"
              style={{ background: "rgba(210,255,0,0.1)", color: "#D2FF00" }}
            >
              <feat.Icon className="w-4 h-4" />
            </div>
            <div>
              <div
                className="text-[10px] font-black tracking-widest text-white uppercase mb-1"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {feat.title}
              </div>
              <div className="text-zinc-600 text-xs leading-relaxed">{feat.desc}</div>
            </div>
          </div>
        ))}
      </motion.div>

    </section>
  );
}
