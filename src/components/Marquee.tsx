"use client";

import React from "react";

const items = [
  "DIGITAL WARDROBE",
  "VIRTUAL TRY-ON",
  "AI STYLIST",
  "TRENDING LOOKS",
  "STYLE MATCH",
  "FIT SCANNER",
  "OUTFIT AI",
  "COLOUR PALETTE",
  "SMART PACKING",
  "CLOSET EDIT",
];

const track = [...items, ...items]; // doubled for seamless loop

export default function Marquee() {
  return (
    <div className="w-full overflow-hidden border-y border-white/[0.06] relative z-10">
      {/* Top row — scrolls left, neon yellow bg */}
      <div
        className="overflow-hidden py-3 border-b border-black/40"
        style={{ background: "#D2FF00" }}
      >
        <div className="marquee-track-left">
          {track.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 px-6 shrink-0"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "0.8rem",
                letterSpacing: "0.18em",
                color: "#111112",
              }}
            >
              {item}
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "#111112", opacity: 0.4 }}
              />
            </span>
          ))}
        </div>
      </div>

      {/* Bottom row — scrolls right, dark bg */}
      <div
        className="overflow-hidden py-3"
        style={{ background: "#111112" }}
      >
        <div className="marquee-track-right">
          {track.map((item, i) => (
            <span
              key={i}
              className="flex items-center gap-6 px-6 shrink-0"
              style={{
                fontFamily: "'Barlow Condensed', sans-serif",
                fontWeight: 900,
                fontSize: "0.8rem",
                letterSpacing: "0.18em",
                color: "rgba(210,255,0,0.35)",
              }}
            >
              {item}
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ background: "rgba(210,255,0,0.3)" }}
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
