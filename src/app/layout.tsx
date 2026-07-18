import type { Metadata } from "next";
import { Inter, Barlow_Condensed } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "900"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "900"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Hue & Fit | AI-Powered Digital Wardrobe & Virtual Styling",
  description: "The world's most immersive AI fashion platform. Scan your wardrobe, get styled by AI, and virtually try on outfits before you wear them.",
  keywords: "virtual try-on, AI styling, digital wardrobe, fashion AI, outfit recommendations, virtual dressing room",
  openGraph: {
    title: "Hue & Fit | AI-Powered Digital Wardrobe & Virtual Styling",
    description: "The world's most immersive AI fashion platform.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${barlowCondensed.variable} h-full antialiased dark scroll-smooth`}
    >
      <body className="min-h-full bg-background text-foreground font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
