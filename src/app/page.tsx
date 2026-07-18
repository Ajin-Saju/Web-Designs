import Navbar from "@/components/Navbar";
import BackgroundEffects from "@/components/BackgroundEffects";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Featured from "@/components/Featured";
import VirtualTryOn from "@/components/VirtualTryOn";
import Trending from "@/components/Trending";
import Testimonials from "@/components/Testimonials";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Immersive background effects */}
      <BackgroundEffects />

      {/* Header */}
      <Navbar />

      {/* Sections */}
      <main className="flex-1 w-full overflow-hidden">
        <Hero />
        <Marquee />
        <Featured />
        <VirtualTryOn />
        <Trending />
        <Testimonials />
        <Newsletter />
      </main>

      <Footer />
    </>
  );
}
