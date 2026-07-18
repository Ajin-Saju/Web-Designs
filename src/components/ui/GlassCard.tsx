import React from "react";

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  hoverGlow?: boolean;
}

export const GlassCard = React.forwardRef<HTMLDivElement, GlassCardProps>(
  ({ children, className = "", hoverGlow = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={`glass-card p-6 relative overflow-hidden transition-all duration-500 ${className} ${
          hoverGlow ? "hover:shadow-[0_0_50px_0_rgba(124,58,237,0.15)]" : ""
        }`}
        {...props}
      >
        {/* Subtle inner linear highlight border */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-white/0 pointer-events-none rounded-[24px]" />
        
        <div className="relative z-10">{children}</div>
      </div>
    );
  }
);

GlassCard.displayName = "GlassCard";
export default GlassCard;
