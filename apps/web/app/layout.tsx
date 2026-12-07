import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Inter } from "next/font/google";
import "@/ui/index.css";

// Self-hosted through next/font: the same two families (Inter for body,
// Hanken Grotesk for headlines) are now downloaded at build time and served
// from /_next/static instead of being requested from fonts.googleapis.com on
// every page load. The CSS variables are consumed by ui/index.css.
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const hankenGrotesk = Hanken_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-hanken-grotesk",
});

export const metadata: Metadata = {
  title: "AMBIT | External Brain",
  verification: {
    google: "_efNr4cnJdWPjbOLaXXnDfTrUY1OYn-79LPsO447wXE",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`light ${inter.variable} ${hankenGrotesk.variable}`}>
      <body className="bg-[#EFEFEF] text-[#1b1c1c] min-h-screen">{children}</body>
    </html>
  );
}
