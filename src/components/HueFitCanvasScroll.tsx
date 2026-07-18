"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { 
  ArrowRight, 
  Activity, 
  Flame, 
  Sparkles, 
  Mail, 
  User, 
  Target, 
  ChevronDown, 
  Zap, 
  Brain,
  Layers
} from "lucide-react";

export default function HueFitCanvasScroll() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const stickyWrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  // Section refs for GSAP scroll animations
  const heroRef = useRef<HTMLDivElement>(null);
  const philosophyRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);

  // States
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [useFallback, setUseFallback] = useState(false);

  // Mutable refs for high-performance canvas draw loop (avoid React state re-renders at 60fps)
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameIndexRef = useRef<number>(0);
  const totalFrames = 300;
  
  // Scroll and mouse tracker refs for fallback animation
  const scrollProgressRef = useRef<number>(0);
  const scrollVelocityRef = useRef<number>(0);
  const targetMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const currentMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Contact form state
  const [formState, setFormState] = useState({ name: "", email: "", goals: "" });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Load image frame sequence
  useEffect(() => {
    let active = true;
    let loadedCount = 0;
    const images: HTMLImageElement[] = [];

    const handleProgress = (index: number, success: boolean) => {
      if (!active) return;
      
      // If the first frame fails, trigger fallback immediately to avoid blocking the UI
      if (index === 1 && !success) {
        console.warn("First frame failed to load. Launching generative canvas fallback mode.");
        setUseFallback(true);
        setLoading(false);
        return;
      }

      loadedCount++;
      const progressPercent = Math.round((loadedCount / totalFrames) * 100);
      setLoadingProgress(progressPercent);

      // If we've loaded enough or checked all, end loading
      if (loadedCount >= totalFrames) {
        // Double-check if we actually have images or if they all failed
        const successfulImages = images.filter(img => img.complete && img.naturalWidth > 0);
        if (successfulImages.length < 10) {
          console.warn("Too few images loaded successfully. Falling back to generative mode.");
          setUseFallback(true);
        }
        setLoading(false);
      }
    };

    // Preload loop
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const frameNum = String(i).padStart(3, "0");
      img.src = `/frames/frame_${frameNum}.jpg`;

      img.onload = () => {
        images[i - 1] = img;
        handleProgress(i, true);
      };

      img.onerror = () => {
        // Fallback placeholder image or logic trigger
        handleProgress(i, false);
      };
    }

    imagesRef.current = images;

    // Timeout safety: if stuck in loading after 3.5 seconds, force fallback
    const timeoutId = setTimeout(() => {
      if (active && loading) {
        console.warn("Loading sequence timed out. Starting generative fallback.");
        setUseFallback(true);
        setLoading(false);
      }
    }, 3500);

    return () => {
      active = false;
      clearTimeout(timeoutId);
    };
  }, []);

  // Main scroll binding, mouse listeners and animation loop
  useEffect(() => {
    // 1. Register GSAP plugins
    gsap.registerPlugin(ScrollTrigger);

    // 2. Mouse tracker
    const handleMouseMove = (e: MouseEvent) => {
      targetMouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouseRef.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 3. Aspect Ratio Cover Drawing Logic
    const drawImageCover = (ctx: CanvasRenderingContext2D, img: HTMLImageElement, canvas: HTMLCanvasElement) => {
      const w = canvas.width;
      const h = canvas.height;
      const imgW = img.width;
      const imgH = img.height;
      
      const r = Math.min(w / imgW, h / imgH);
      let nw = imgW * r;
      let nh = imgH * r;
      
      if (nw < w) nw = w;
      if (nh < h) nh = h;
      
      const cw = imgW / (nw / w);
      const ch = imgH / (nh / h);
      
      const cx = Math.max(0, (imgW - cw) * 0.5);
      const cy = Math.max(0, (imgH - ch) * 0.5);

      ctx.drawImage(img, cx, cy, cw, ch, 0, 0, w, h);
    };

    // 4. Fallback Generative Canvas Animation System
    // We create a gorgeous swirling visual flow-field when frames are not loaded
    interface Particle {
      x: number;
      y: number;
      size: number;
      angle: number;
      speed: number;
      distance: number;
      color: string;
      alpha: number;
      spinSpeed: number;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Resize handler
    const resizeCanvas = () => {
      canvas.width = window.innerWidth * (window.devicePixelRatio || 1);
      canvas.height = window.innerHeight * (window.devicePixelRatio || 1);
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
    };
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas, { passive: true });

    // Initialize particles
    const particleCount = 120;
    const particles: Particle[] = [];
    const colorPalette = [
      "rgba(210, 255, 0, ",  // Signature Neon Yellow/Green (#D2FF00)
      "rgba(255, 0, 128, ",  // Deep Pink / Magenta
      "0, 242, 254, ",       // Glowing Cyan
      "123, 31, 162, "       // Elite Purple
    ];

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        angle: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.5 + 0.5,
        distance: Math.random() * Math.min(canvas.width, canvas.height) * 0.4 + 20,
        color: colorPalette[Math.floor(Math.random() * colorPalette.length)],
        alpha: Math.random() * 0.5 + 0.2,
        spinSpeed: (Math.random() - 0.5) * 0.015
      });
    }

    // 5. GSAP ScrollTrigger Timeline Configuration
    // Creates ScrollTrigger scroll binds for the sequential drawing and sections fade
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: scrollContainerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2, // Adds beautiful inertial damping
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          // Calculate scrolling velocity and normalize it
          scrollVelocityRef.current = Math.abs(self.getVelocity() / 1500);
        }
      }
    });

    // Animate the frames index ref from 0 to 299
    tl.to(currentFrameIndexRef, {
      current: totalFrames - 1,
      ease: "none",
      onUpdate: () => {
        // Redraw only if using frames and frame loader succeeded
        if (!useFallback && imagesRef.current.length > 0) {
          const index = Math.round(currentFrameIndexRef.current);
          const img = imagesRef.current[index];
          if (img && img.complete && img.naturalWidth > 0) {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            drawImageCover(ctx, img, canvas);
          }
        }
      }
    }, 0); // Active across the entire timeline span

    // 6. Section Fade Timings matching scroll ranges
    // Hero Section (0% - 20%)
    gsap.set(heroRef.current, { opacity: 1, y: 0, scale: 1 });
    tl.to(heroRef.current, {
      opacity: 0,
      y: -40,
      scale: 0.95,
      ease: "power2.inOut",
    }, 0.15); // Starts fading out around 15% scroll

    // Philosophy Section (20% - 40%)
    gsap.set(philosophyRef.current, { opacity: 0, y: 50, scale: 0.95 });
    tl.to(philosophyRef.current, {
      opacity: 1,
      y: 0,
      scale: 1,
      ease: "power2.out",
    }, 0.22) // Fades in around 22%
    .to(philosophyRef.current, {
      opacity: 0,
      y: -40,
      scale: 0.95,
      ease: "power2.in",
    }, 0.38); // Fades out around 38%

    // Pillars Section (40% - 70%)
    gsap.set(pillarsRef.current, { opacity: 0, y: 60 });
    tl.to(pillarsRef.current, {
      opacity: 1,
      y: 0,
      ease: "power3.out",
    }, 0.45) // Fades in around 45%
    .to(pillarsRef.current, {
      opacity: 0,
      y: -40,
      ease: "power2.in",
    }, 0.68); // Fades out around 68%

    // Contact/Footer Section (70% - 100%)
    gsap.set(contactRef.current, { opacity: 0, y: 60 });
    tl.to(contactRef.current, {
      opacity: 1,
      y: 0,
      ease: "power3.out",
    }, 0.76); // Fades in around 76% and remains

    // 7. RequestAnimationFrame Loop for Fallback and Smooth Mouse Parallax
    let animationFrameId = 0;
    
    const renderLoop = () => {
      // Lerp mouse coordinates for smooth inertia
      currentMouseRef.current.x += (targetMouseRef.current.x - currentMouseRef.current.x) * 0.08;
      currentMouseRef.current.y += (targetMouseRef.current.y - currentMouseRef.current.y) * 0.08;

      // Draw fallback or overlay graphics
      if (useFallback) {
        // Draw trailing background overlay (creates organic blur trails)
        ctx.fillStyle = "rgba(10, 10, 11, 0.12)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;

        // Dynamic color changes based on scroll progression (hue shifting)
        const progress = scrollProgressRef.current;
        const velocity = scrollVelocityRef.current;

        // Draw dynamic orbital core gradient
        const coreGradient = ctx.createRadialGradient(
          centerX + currentMouseRef.current.x * 30, 
          centerY - currentMouseRef.current.y * 30, 
          10,
          centerX, 
          centerY, 
          Math.min(canvas.width, canvas.height) * (0.35 + velocity * 0.2)
        );

        // Core colors mapping to Scroll Phases:
        // Hero: Purple/Pink -> Philo: Vibrant Cyan -> Pillars: Neon Yellow -> Contact: Glowing Emerald
        if (progress < 0.25) {
          // Hero phase (Vibrant Purple-Pink)
          coreGradient.addColorStop(0, "rgba(123, 31, 162, 0.25)");
          coreGradient.addColorStop(0.5, "rgba(255, 0, 128, 0.08)");
          coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else if (progress < 0.45) {
          // Philosophy phase (Electric Cyan/Blue)
          coreGradient.addColorStop(0, "rgba(0, 242, 254, 0.25)");
          coreGradient.addColorStop(0.5, "rgba(30, 144, 255, 0.08)");
          coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else if (progress < 0.75) {
          // Pillars phase (Brand Signature Neon Yellow-Green)
          coreGradient.addColorStop(0, "rgba(210, 255, 0, 0.2)");
          coreGradient.addColorStop(0.5, "rgba(210, 255, 0, 0.05)");
          coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          // Contact phase (Bright Turquoise/Emerald)
          coreGradient.addColorStop(0, "rgba(46, 213, 115, 0.25)");
          coreGradient.addColorStop(0.6, "rgba(0, 242, 254, 0.06)");
          coreGradient.addColorStop(1, "rgba(0, 0, 0, 0)");
        }

        ctx.fillStyle = coreGradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach((p) => {
          // Particles orbit the center and expand based on scroll velocity
          p.angle += p.spinSpeed * (1 + velocity * 5);
          
          // Hover mouse influence vector
          const mouseInfluenceX = currentMouseRef.current.x * 40;
          const mouseInfluenceY = -currentMouseRef.current.y * 40;

          // Orbit calculations
          const destX = centerX + Math.cos(p.angle) * p.distance + mouseInfluenceX;
          const destY = centerY + Math.sin(p.angle) * p.distance + mouseInfluenceY;

          // Slerp particle coordinate updates
          p.x += (destX - p.x) * 0.05;
          p.y += (destY - p.y) * 0.05;

          // Expand distance on scroll velocity
          const baseDistance = p.distance;
          p.distance = baseDistance + (velocity * 200 * (Math.random() - 0.2));
          // Clamp distance
          if (p.distance > Math.max(canvas.width, canvas.height) * 0.8) {
            p.distance = Math.random() * 100 + 50;
          }
          if (p.distance < 20) p.distance = 20;

          // Render glowing circle particles
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * (1 + velocity * 0.8), 0, Math.PI * 2);
          
          // Modulate alpha based on motion speed
          const finalAlpha = Math.min(p.alpha * (1 + velocity), 0.95);
          
          if (p.color.startsWith("rgba")) {
            ctx.fillStyle = `${p.color}${finalAlpha})`;
          } else {
            ctx.fillStyle = `rgba(${p.color}${finalAlpha})`;
          }
          
          ctx.shadowBlur = 10 + velocity * 15;
          
          // Color match shadow to color value
          if (p.color.includes("210, 255")) {
            ctx.shadowColor = "#D2FF00";
          } else if (p.color.includes("255, 0")) {
            ctx.shadowColor = "#ff0080";
          } else {
            ctx.shadowColor = "#00f2fe";
          }

          ctx.fill();
          ctx.shadowBlur = 0; // Reset shadow for efficiency
        });
      } else {
        // If image frames are active but user isn't scrolling, redraw occasionally to prevent canvas clearing issues
        const index = Math.round(currentFrameIndexRef.current);
        const img = imagesRef.current[index];
        if (img && img.complete && img.naturalWidth > 0) {
          drawImageCover(ctx, img, canvas);
        }
      }

      animationFrameId = requestAnimationFrame(renderLoop);
    };
    renderLoop();

    // Cleanup listeners
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [useFallback, loading]);

  // Form submission handler
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formState.name && formState.email) {
      setFormSubmitted(true);
      // Demo submit log
      console.log("Hue & Fit transformation request:", formState);
    }
  };

  return (
    <div ref={scrollContainerRef} className="relative w-full h-[400vh] bg-[#0a0a0b] text-white">
      {/* Fixed Sticky Canvas Wrapper */}
      <div 
        ref={stickyWrapperRef} 
        className="sticky top-0 left-0 w-full h-screen overflow-hidden flex flex-col justify-between z-10"
      >
        {/* Canvas Background */}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full -z-10 object-cover bg-black" />

        {/* Global Noise Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.015] bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 200 200\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'noiseFilter\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'3\' stitchTiles=\'stitch\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23noiseFilter)\'/%3E%3C/svg%3E')] -z-5" />

        {/* Fixed Glassmorphic Navbar */}
        <header className="w-full px-6 md:px-12 py-4 md:py-6 flex justify-between items-center backdrop-blur-md bg-black/20 border-b border-white/5 z-50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#D2FF00] flex items-center justify-center shadow-[0_0_15px_rgba(210,255,0,0.5)] animate-pulse">
              <Zap className="w-4 h-4 text-black stroke-[3]" />
            </div>
            <span className="font-display text-xl md:text-2xl tracking-[0.15em] uppercase text-white font-extrabold">
              Hue <span className="text-[#D2FF00]">&</span> Fit
            </span>
          </div>
          <nav className="hidden md:flex gap-8 text-sm font-semibold tracking-wider uppercase text-zinc-400">
            <button 
              onClick={() => window.scrollTo({ top: window.innerHeight * 0.9, behavior: "smooth" })}
              className="hover:text-white transition-colors duration-200"
            >
              Philosophy
            </button>
            <button 
              onClick={() => window.scrollTo({ top: window.innerHeight * 1.9, behavior: "smooth" })}
              className="hover:text-white transition-colors duration-200"
            >
              Pillars
            </button>
            <button 
              onClick={() => window.scrollTo({ top: window.innerHeight * 3.1, behavior: "smooth" })}
              className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-white/20 transition-all duration-300 backdrop-blur-md"
            >
              Join Program
            </button>
          </nav>
        </header>

        {/* --- SCROLL STORYTELLING CONTENT --- */}
        <div className="relative flex-1 w-full flex items-center justify-center">
          
          {/* Section 1: Hero (0% - 20% scroll) */}
          <div 
            ref={heroRef}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pointer-events-none"
          >
            <div className="pointer-events-auto flex flex-col items-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-[#D2FF00]/20 bg-[#D2FF00]/5 text-[#D2FF00] text-xs font-bold uppercase tracking-widest backdrop-blur-md animate-bounce">
                <Sparkles className="w-3.5 h-3.5" /> Full-Spectrum Elite Coaching
              </div>
              <h1 className="font-display text-4xl sm:text-6xl md:text-8xl tracking-tight leading-[1.05] uppercase text-white font-black drop-shadow-2xl">
                Discover Your <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D2FF00] via-cyan-400 to-[#ff0080]">
                  True Colors.
                </span>
                <br />
                Shape Your Best Self.
              </h1>
              <p className="mt-8 text-base md:text-xl text-zinc-300 max-w-2xl font-light leading-relaxed">
                Wellness isn't black and white. At <strong className="text-white font-semibold">Hue & Fit</strong>, we blend vibrant nutrition design with elite physical conditioning and mindset engineering.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-4 items-center justify-center">
                <button 
                  onClick={() => window.scrollTo({ top: window.innerHeight * 3.1, behavior: "smooth" })}
                  className="group flex items-center gap-2 px-8 py-4 rounded-full font-bold uppercase tracking-wider bg-white text-black hover:bg-[#D2FF00] hover:shadow-[0_0_25px_rgba(210,255,0,0.6)] hover:scale-105 transition-all duration-300 cursor-pointer"
                >
                  Start Your Journey 
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
                </button>
              </div>
            </div>
          </div>

          {/* Section 2: The Philosophy (20% - 40% scroll) */}
          <div 
            ref={philosophyRef}
            className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 max-w-4xl mx-auto pointer-events-none"
          >
            <div className="pointer-events-auto backdrop-blur-xl bg-black/40 border border-white/10 p-8 md:p-14 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] max-w-3xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-cyan-400 mb-6">
                <Activity className="w-4 h-4" /> The Philosophy
              </div>
              <h2 className="font-display text-3xl sm:text-5xl uppercase font-black text-white leading-tight">
                More Than Just Sweat.
              </h2>
              <div className="w-16 h-1 bg-gradient-to-r from-cyan-400 to-[#D2FF00] mx-auto my-6 rounded-full" />
              <p className="text-base sm:text-lg md:text-xl text-zinc-300 leading-relaxed font-light">
                We believe in a full-spectrum approach to your health. Your mind, body, and aesthetic all play a role in how you show up in the world. Watch your transformation unfold as you scroll.
              </p>
            </div>
          </div>

          {/* Section 3: Our Core Pillars (40% - 70% scroll) */}
          <div 
            ref={pillarsRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-4 max-w-7xl mx-auto pointer-events-none"
          >
            <div className="w-full flex flex-col items-center">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#D2FF00] mb-4">
                <Layers className="w-4 h-4" /> Three Pillars of Excellence
              </div>
              <h2 className="font-display text-3xl sm:text-5xl uppercase font-black text-white mb-10 text-center">
                Our Core Pillars
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 w-full max-w-5xl pointer-events-auto">
                {/* Card 1: Hue */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl hover:bg-white/10 hover:border-[#D2FF00]/40 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-[#D2FF00]/20 to-lime-500/20 border border-[#D2FF00]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Flame className="w-7 h-7 text-[#D2FF00]" />
                  </div>
                  <h3 className="font-display text-2xl uppercase font-extrabold text-white mb-3">
                    Hue: Nutrition
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">
                    Fueling your body with the color, vitality, and cellular energy it needs to perform at its peak potential. Custom meal matrices designed for your biology.
                  </p>
                </div>

                {/* Card 2: Fit */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl hover:bg-white/10 hover:border-cyan-400/40 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-cyan-400/20 to-blue-500/20 border border-cyan-400/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Zap className="w-7 h-7 text-cyan-400" />
                  </div>
                  <h3 className="font-display text-2xl uppercase font-extrabold text-white mb-3">
                    Fit: Strength
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">
                    Forging a resilient, powerful physical frame. High-performance programming tailored for athletic power, aesthetic balance, and cardiovascular efficiency.
                  </p>
                </div>

                {/* Card 3: Mind */}
                <div className="backdrop-blur-xl bg-white/5 border border-white/10 p-8 rounded-2xl shadow-xl hover:bg-white/10 hover:border-pink-500/40 hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center group">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-pink-500/20 to-purple-500/20 border border-pink-500/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Brain className="w-7 h-7 text-pink-400" />
                  </div>
                  <h3 className="font-display text-2xl uppercase font-extrabold text-white mb-3">
                    Mind: Coaching
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">
                    Breaking deep-seated cognitive barriers. 1-on-1 performance psychology to optimize clarity, stress-adaptation, sleep cycles, and daily momentum.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Section 4: Contact / Footer (70% - 100% scroll) */}
          <div 
            ref={contactRef}
            className="absolute inset-0 flex flex-col items-center justify-center px-4 max-w-4xl mx-auto pointer-events-none"
          >
            <div className="pointer-events-auto w-full max-w-xl backdrop-blur-2xl bg-black/60 border border-white/10 p-8 md:p-10 rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,0.8)]">
              <h2 className="font-display text-3xl sm:text-4xl uppercase font-black text-white text-center leading-tight mb-2">
                Ready to Step Into the Light?
              </h2>
              <p className="text-zinc-400 text-sm text-center mb-8 font-light max-w-md mx-auto">
                Submit your profile details below. A Hue & Fit program consultant will schedule your bio-signature consult.
              </p>

              {formSubmitted ? (
                <div className="text-center py-10 flex flex-col items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-[#D2FF00]/10 border border-[#D2FF00]/30 flex items-center justify-center mb-6 text-[#D2FF00]">
                    <Sparkles className="w-8 h-8 animate-pulse" />
                  </div>
                  <h3 className="font-display text-2xl uppercase font-bold text-white mb-2">Application Received!</h3>
                  <p className="text-zinc-400 text-sm max-w-sm">
                    Thank you, {formState.name}. We have saved your goals. A consultant will reach out via email ({formState.email}) within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-5">
                  <div className="relative">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold block mb-1.5 ml-1">Full Name</label>
                    <div className="relative flex items-center">
                      <User className="absolute left-4 w-4 h-4 text-zinc-500" />
                      <input 
                        type="text"
                        required
                        placeholder="Enter your name"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#D2FF00] focus:ring-1 focus:ring-[#D2FF00]/30 text-white placeholder-zinc-500 text-sm transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold block mb-1.5 ml-1">Email Address</label>
                    <div className="relative flex items-center">
                      <Mail className="absolute left-4 w-4 h-4 text-zinc-500" />
                      <input 
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#D2FF00] focus:ring-1 focus:ring-[#D2FF00]/30 text-white placeholder-zinc-500 text-sm transition-all outline-none"
                      />
                    </div>
                  </div>

                  <div className="relative">
                    <label className="text-[10px] uppercase tracking-widest text-zinc-400 font-bold block mb-1.5 ml-1">Primary Wellness Goal</label>
                    <div className="relative flex items-start">
                      <Target className="absolute left-4 top-3.5 w-4 h-4 text-zinc-500" />
                      <textarea 
                        rows={3}
                        required
                        placeholder="Describe what you want to achieve (e.g., body recomposition, mental clarity, athletic performance)"
                        value={formState.goals}
                        onChange={(e) => setFormState({ ...formState, goals: e.target.value })}
                        className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl focus:border-[#D2FF00] focus:ring-1 focus:ring-[#D2FF00]/30 text-white placeholder-zinc-500 text-sm transition-all outline-none resize-none"
                      />
                    </div>
                  </div>

                  <button 
                    type="submit"
                    className="w-full py-4 mt-2 rounded-xl bg-[#D2FF00] text-black font-extrabold uppercase tracking-widest hover:bg-[#e1ff33] hover:shadow-[0_0_30px_rgba(210,255,0,0.5)] active:scale-[0.98] transition-all duration-300 text-sm cursor-pointer"
                  >
                    Transform Now
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>

        {/* Fixed Responsive Footer bar */}
        <footer className="w-full px-6 md:px-12 py-4 flex flex-col sm:flex-row justify-between items-center border-t border-white/5 bg-black/10 text-zinc-500 text-xs gap-3">
          <div>
            &copy; 2026 HUE & FIT Coaching. All rights reserved.
          </div>
          <div className="flex gap-6">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="text-[#D2FF00]/60 font-semibold uppercase tracking-widest">Scroll to Navigate</span>
          </div>
        </footer>
      </div>

      {/* Floating Scroll Indicator on Hero */}
      <div 
        className="fixed bottom-20 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center text-zinc-400 gap-1.5 transition-opacity duration-500 pointer-events-none text-xs uppercase tracking-[0.2em] font-semibold"
        style={{
          opacity: scrollProgressRef.current > 0.05 ? 0 : 1,
        }}
      >
        <span>Scroll to Explore</span>
        <ChevronDown className="w-4 h-4 animate-bounce text-[#D2FF00]" />
      </div>

      {/* Full Screen Preloading Blur Veil */}
      {loading && (
        <div className="fixed inset-0 bg-[#0a0a0b] z-[9999] flex flex-col items-center justify-center p-4">
          <div className="w-full max-w-sm flex flex-col items-center">
            {/* Pulsing Core */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#D2FF00] to-cyan-500 flex items-center justify-center shadow-[0_0_35px_rgba(210,255,0,0.3)] mb-8 animate-spin duration-3000">
              <Zap className="w-8 h-8 text-black stroke-[2.5]" />
            </div>
            
            <h3 className="font-display text-2xl uppercase tracking-widest text-white mb-2 font-black">
              Calibrating Hues
            </h3>
            <p className="text-zinc-500 text-xs uppercase tracking-wider mb-6 text-center max-w-xs leading-relaxed">
              Preloading immersive 3D canvas sequence...
            </p>

            {/* Load bar */}
            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden mb-3">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-[#D2FF00] transition-all duration-300 shadow-[0_0_10px_rgba(210,255,0,0.6)]"
                style={{ width: `${loadingProgress}%` }}
              />
            </div>

            <span className="text-[10px] font-mono tracking-widest text-zinc-400 font-bold uppercase">
              {loadingProgress}% Loaded
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
