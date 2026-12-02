import type { Metadata, Viewport } from "next";
import "@/ui/index.css";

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
    <html lang="en" className="light">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Hanken+Grotesk:wght@600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
      </head>
      <body className="bg-[#EFEFEF] text-[#1b1c1c] min-h-screen">{children}</body>
    </html>
  );
}
