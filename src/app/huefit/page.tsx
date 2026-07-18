import { Metadata } from "next";
import HueFitCanvasScroll from "@/components/HueFitCanvasScroll";

export const metadata: Metadata = {
  title: "Hue & Fit | Discover Your True Colors. Shape Your Best Self.",
  description: "At Hue & Fit, we blend vibrant energy with elite fitness programming. Experience a full-spectrum approach to nutrition, strength training, and mindset coaching.",
  keywords: "Hue & Fit, elite fitness, full-spectrum wellness, strength and conditioning, mindset coaching, dynamic nutrition, interactive wellness, 3D storytelling fitness",
  openGraph: {
    title: "Hue & Fit | Discover Your True Colors. Shape Your Best Self.",
    description: "At Hue & Fit, we blend vibrant energy with elite fitness programming. Shape your best self through our interactive full-spectrum coaching.",
    type: "website",
    locale: "en_US",
  },
};

export default function HueFitPage() {
  return (
    <main className="relative w-full min-h-screen bg-black overflow-x-hidden select-none">
      <HueFitCanvasScroll />
    </main>
  );
}
