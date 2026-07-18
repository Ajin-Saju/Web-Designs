import React from "react";

interface LogoProps {
  size?: "sm" | "md" | "lg";
}

export default function Logo({ size = "md" }: LogoProps) {
  const iconSizes = {
    sm: "h-10 w-auto",
    md: "h-28 w-auto -my-6",
    lg: "h-36 w-auto -my-10",
  };

  const textSizes = {
    sm: "text-2xl",
    md: "text-4xl",
    lg: "text-5xl",
  };

  const subTextSizes = {
    sm: "text-[9px]",
    md: "text-[11px]",
    lg: "text-[13px]",
  };

  return (
    <img
      src="/img/fulllogo.png"
      alt="Hue & Fit Logo"
      className={`${iconSizes[size]} flex-shrink-0 object-contain`}
    />
  );
}
