"use client";

import React, { useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function BackgroundEffects() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 50, damping: 25 });
  const springY = useSpring(mouseY, { stiffness: 50, damping: 25 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="fixed inset-0 w-full h-full bg-background -z-50 overflow-hidden select-none pointer-events-none">
      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Static radial ambient — very faint neon yellow top-centre */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_40%_at_50%_-10%,rgba(210,255,0,0.07),transparent)]" />

      {/* Neon yellow orb — top-left, very dim */}
      <div
        className="absolute top-[-15%] left-[-10%] w-[55vw] h-[55vw] rounded-full blur-[160px] animate-aurora-slow mix-blend-screen"
        style={{ background: "rgba(210,255,0,0.06)" }}
      />

      {/* White orb — bottom-right, extremely dim */}
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full blur-[140px] animate-aurora-medium mix-blend-screen"
        style={{ background: "rgba(255,255,255,0.04)" }}
      />

      {/* Second neon orb — mid-right, barely visible */}
      <div
        className="absolute top-[40%] right-[5%] w-[30vw] h-[30vw] rounded-full blur-[120px] animate-aurora-fast mix-blend-screen"
        style={{ background: "rgba(210,255,0,0.04)" }}
      />

      {/* Mouse-following neon glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full blur-[80px] top-0 left-0"
        style={{
          background: "radial-gradient(circle, rgba(210,255,0,0.04) 0%, rgba(0,0,0,0) 70%)",
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%",
        }}
      />

      {/* Grid overlay — tight, very faint */}
      <div
        className="absolute inset-0 opacity-[0.025]"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)`,
          backgroundSize: "80px 80px",
        }}
      />

      {/* Bottom-to-top fade to keep sections readable */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background/60" />
    </div>
  );
}
