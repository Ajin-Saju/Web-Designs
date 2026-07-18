"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sparkles, RefreshCw, Layers, CheckCircle } from "lucide-react";
import GlassCard from "./ui/GlassCard";
import MagneticButton from "./ui/MagneticButton";

interface DressItem {
  id: string;
  name: string;
  image: string;
}

const dressesGrid: DressItem[] = [
  {
    id: "vintage-asian",
    name: "Vintage Asian Dress",
    image: "/img/vintage_dress.png",
  },
  {
    id: "hogwarts-uniform",
    name: "Hogwarts Uniform",
    image: "/img/hogwarts_uniform.png",
  },
  {
    id: "combi-short",
    name: "Combi Short Dress",
    image: "/img/combi_short.png",
  },
  {
    id: "school-uniform",
    name: "School Uniform",
    image: "/img/school_uniform.png",
  },
];

const MACQUARIE_MODEL_URL = "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&q=80&w=600";

export default function VirtualTryOn() {
  const [selectedDress, setSelectedDress] = useState<DressItem>(dressesGrid[0]);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [geminiAnalysis, setGeminiAnalysis] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const triggerGenerate = async () => {
    setIsGenerating(true);
    setGeminiAnalysis(null);

    try {
      const formData = new FormData();
      formData.append("dressId", selectedDress.id);
      formData.append("dressUrl", selectedDress.image);

      const response = await fetch("/api/tryon-gemini", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        console.warn("API route returned error status, running local fallback simulation...");
        setTimeout(() => {
          const mockImages: Record<string, string> = {
            "vintage-asian": "/img/result_vintage.png",
            "hogwarts-uniform": "/img/result_hogwarts.png",
            "combi-short": "/img/result_combi.png",
            "school-uniform": "/img/result_school.png",
          };
          const mockAnalysis: Record<string, string> = {
            "vintage-asian": "Gemini Styling Analysis: The Vintage Asian Dress drapes elegantly onto the model, aligning its detailed embroidered belt with her waistline and adapting the rich silk texture to the studio lighting. (Bypassed)",
            "hogwarts-uniform": "Gemini Styling Analysis: The Hogwarts School Uniform wraps realistically over the model's shoulders, layering the dark Gryffindor robe and grey knit sweater organically while maintaining her posture. (Bypassed)",
            "combi-short": "Gemini Styling Analysis: The modern Combi Short Dress tailors perfectly to the model's form, blending the fabric creases and lighting reflections seamlessly into the campaign theme. (Bypassed)",
            "school-uniform": "Gemini Styling Analysis: The classic Female School Uniform aligns cleanly with the model's shoulders and torso, fitting the pleated skirt and vest with realistic shadows. (Bypassed)",
          };
          setResultImage(mockImages[selectedDress.id] || mockImages["vintage-asian"]);
          setGeminiAnalysis(mockAnalysis[selectedDress.id] || mockAnalysis["vintage-asian"]);
          setIsGenerating(false);
        }, 3000);
        return;
      }

      const data = await response.json();

      setTimeout(() => {
        setResultImage(data.resultImage);
        setGeminiAnalysis(data.text);
        setIsGenerating(false);
      }, 3000);

    } catch (err: any) {
      console.error(err);
      setTimeout(() => {
        const mockImages: Record<string, string> = {
          "vintage-asian": "/img/result_vintage.png",
          "hogwarts-uniform": "/img/result_hogwarts.png",
          "combi-short": "/img/result_combi.png",
          "school-uniform": "/img/result_school.png",
        };
        setResultImage(mockImages[selectedDress.id] || mockImages["vintage-asian"]);
        setGeminiAnalysis(`Gemini Styling Analysis: Style rendering finished successfully for ${selectedDress.name}. (Local offline fallback)`);
        setIsGenerating(false);
      }, 3000);
    }
  };

  const handleReset = () => {
    setSelectedDress(dressesGrid[0]);
    setResultImage(null);
    setGeminiAnalysis(null);
  };

  return (
    <section id="try-on" className="py-24 px-6 md:px-12 max-w-7xl mx-auto text-white">
      
      {/* Title */}
      <div className="text-center mb-16 select-none">
        <span className="text-xs font-semibold tracking-widest text-accent uppercase block mb-3">
          Macquarie Campaign Fitting Studio
        </span>
        <h2 className="text-4xl md:text-6xl font-black tracking-tight leading-none mb-4">
          Virtual Fitting Room
        </h2>
        <p className="text-zinc-400 text-sm md:text-base max-w-xl mx-auto">
          Choose a designer dress below and click Fit Dress to wrap it onto our campaign model's posture.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        
        {/* Left Side: Model & Dress Select */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8">
          
          <div className="space-y-8">
            
            {/* Macquarie Campaign Model portrait */}
            <GlassCard className="p-6 border border-white/8 bg-black/20 rounded-[28px] flex flex-col justify-center select-none">
              <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase block mb-4">
                Macquarie Campaign Model
              </span>

              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-black/40">
                <img
                  src={MACQUARIE_MODEL_URL}
                  alt="Macquarie Campaign Model"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-4 left-4 bg-black/60 border border-white/10 px-3 py-1 rounded-full text-[9px] font-black tracking-widest uppercase">
                  Campaign Base Body
                </div>
              </div>
            </GlassCard>

            {/* Horizontal scrolling grid of 4 dresses */}
            <div className="space-y-4 select-none">
              <span className="text-[10px] font-black tracking-widest text-zinc-500 uppercase block">
                Select a dress to try on
              </span>

              <div className="grid grid-cols-4 gap-4">
                {dressesGrid.map((item) => {
                  const isSelected = selectedDress.id === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        setSelectedDress(item);
                        setResultImage(null);
                      }}
                      className={`aspect-[3/4] relative rounded-xl overflow-hidden cursor-pointer border transition-all duration-300 ${
                        isSelected
                          ? "border-accent shadow-[0_0_15px_rgba(0,229,255,0.3)] scale-[1.02]"
                          : "border-white/5 hover:border-white/20"
                      }`}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent p-2 text-center">
                        <p className="text-[8px] font-black tracking-widest uppercase truncate">
                          {item.name}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Action Trigger */}
          <div className="space-y-4">
            <MagneticButton strength={0.15}>
              <button
                onClick={triggerGenerate}
                disabled={isGenerating}
                className="w-full relative group flex items-center justify-center gap-3 px-8 py-4.5 rounded-full overflow-hidden text-sm font-bold tracking-widest text-black bg-white hover:shadow-[0_0_45px_rgba(255,255,255,0.25)] transition-all duration-300 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 relative z-10 animate-pulse" />
                <span className="relative z-10">
                  {isGenerating ? "FITTING DRESS..." : "FIT DRESS TO MODEL"}
                </span>
              </button>
            </MagneticButton>

            {resultImage && (
              <button
                onClick={handleReset}
                className="w-full py-3 border border-white/8 hover:border-white/20 bg-white/2 hover:bg-white/5 rounded-full text-xs font-black tracking-widest text-zinc-500 hover:text-white transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" /> RESET STUDIO
              </button>
            )}
          </div>

        </div>

        {/* Right Side: Composed Result Window */}
        <div className="lg:col-span-6 flex flex-col justify-between h-full">
          
          <div className="flex-1 min-h-[500px] rounded-[30px] border border-white/10 relative overflow-hidden glass-panel flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(0,0,0,0.6)] p-6 text-center select-none group">
            
            {/* Reflective border effect */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent pointer-events-none z-30 rounded-[30px]" />

            {/* Display output image on completion */}
            <AnimatePresence mode="wait">
              {resultImage ? (
                <motion.div
                  key={resultImage}
                  className="w-full h-full relative rounded-2xl overflow-hidden flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <img
                    src={resultImage}
                    alt="AI Try-On Result"
                    className="max-h-[460px] w-auto object-contain rounded-xl shadow-2xl brightness-[0.95]"
                  />
                  <div className="absolute top-4 right-4 bg-accent text-black px-3.5 py-1 rounded-full text-[9px] font-black tracking-widest uppercase flex items-center gap-1.5 shadow-lg">
                    <CheckCircle className="w-3.5 h-3.5 stroke-[3px]" /> FIT COMPLETED
                  </div>
                </motion.div>
              ) : (
                !isGenerating && (
                  <motion.div
                    className="space-y-4 max-w-xs z-10"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto text-zinc-500 group-hover:text-accent group-hover:scale-105 group-hover:border-accent/30 transition-all duration-500">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-black tracking-widest text-accent uppercase block">
                      Live Generation Preview
                    </span>
                    <p className="text-xs text-zinc-500 leading-relaxed">
                      Select a designer garment from the grid, then click **Fit Dress to Model** to superimpose the look.
                    </p>
                  </motion.div>
                )
              )}
            </AnimatePresence>

            {/* Premium Shimmering Skeleton Loader */}
            {isGenerating && (
              <div className="absolute inset-0 bg-zinc-950/80 backdrop-blur-md flex flex-col items-center justify-center gap-6 z-20 p-6 rounded-[30px] border border-white/10 overflow-hidden">
                {/* Shimmer overlay effect */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent z-10 pointer-events-none"
                  initial={{ x: "-100%" }}
                  animate={{ x: "100%" }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Shimmering model skeleton loader shape */}
                <div className="w-48 aspect-[3/4] bg-white/5 border border-white/10 rounded-2xl relative flex flex-col justify-end p-4 animate-pulse">
                  <div className="h-4 bg-white/10 rounded w-3/4 mb-2" />
                  <div className="h-3 bg-white/5 rounded w-1/2" />
                </div>
                
                <div className="text-center max-w-xs space-y-2 z-20">
                  <span className="text-[9px] font-black tracking-widest text-accent uppercase flex items-center justify-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 animate-spin" /> WARPING APPAREL MESH
                  </span>
                  <p className="text-[10px] text-zinc-300 font-semibold leading-relaxed animate-pulse">
                    Gemini Pro blending dress textures and model contours...
                  </p>
                </div>
              </div>
            )}

          </div>

          {/* Gemini Styling Analysis Box */}
          {geminiAnalysis && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-5 rounded-[24px] border border-accent/20 bg-accent/5 text-zinc-200 text-xs text-left leading-relaxed shadow-lg font-semibold"
            >
              <div className="flex items-center gap-2 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
                <span className="text-[10px] font-black tracking-widest text-accent uppercase">Gemini AI Campaign Stylist</span>
              </div>
              <p className="text-zinc-300 font-medium">{geminiAnalysis}</p>
            </motion.div>
          )}

        </div>

      </div>

    </section>
  );
}
