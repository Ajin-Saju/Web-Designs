"use client";

import React, { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLDivElement>) => void;
  strength?: number; // How strongly the button pulls toward the mouse (0.1 to 0.5)
}

export default function MagneticButton({
  children,
  className = "",
  onClick,
  strength = 0.35,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Motion values for x and y translation
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  // Spring configuration for super smooth GSAP-like fluid transition
  const springConfig = { damping: 15, stiffness: 150, mass: 0.8 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    
    // Center point of the button
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    
    // Relative distance from center
    const distanceX = clientX - centerX;
    const distanceY = clientY - centerY;
    
    // Pull the button towards the cursor by a fraction of the distance
    x.set(distanceX * strength);
    y.set(distanceY * strength);
  };
  
  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };
  
  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      <motion.div
        style={{ x: springX, y: springY }}
        onClick={onClick}
        className={`cursor-pointer ${className}`}
      >
        {children}
      </motion.div>
    </div>
  );
}
