import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/providers/LenisProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CustomCursor from "@/components/ui/CustomCursor";
import ScrollToTop from "@/components/ui/ScrollToTop";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: { default: "AURUM NOIR", template: "%s | AURUM NOIR" },
  description: "Perhiasan luxury handcrafted — Where Gold Meets the Night",
  keywords: ["perhiasan luxury", "custom jewelry", "gold jewelry", "aurum noir"],
  themeColor: "#0D0D0D",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${cormorant.variable} ${montserrat.variable} font-sans bg-obsidian text-ivory antialiased`}
      >
        <LenisProvider>
          <CustomCursor />
          <Navbar />
          {children}
          <Footer />
          <ScrollToTop />
        </LenisProvider>
      </body>
    </html>
  );
}
