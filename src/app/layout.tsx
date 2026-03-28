import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Karma Protocol — Decentralized Oracle & Prediction Market",
  description:
    "Karma Protocol combines decentralized prediction markets with a self-oracle mechanism. token holders submit prices weighted by neutrality, eliminating external oracle dependency.",
  keywords: [
    "DeFi",
    "Oracle",
    "Prediction Market",
    "Blockchain",
    "Decentralized",
    "Karma Protocol",
    "GSoC 2026",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="noise-overlay">
        <div className="relative z-10 flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
        {/* Ambient background glows */}
        <div className="pointer-events-none fixed inset-0 z-0">
          <div className="absolute left-1/4 top-0 h-[600px] w-[600px] rounded-full bg-karma-accent/[0.04] blur-[120px]" />
          <div className="absolute right-1/4 top-1/3 h-[500px] w-[500px] rounded-full bg-karma-bull/[0.03] blur-[120px]" />
          <div className="absolute bottom-0 left-1/2 h-[400px] w-[400px] -translate-x-1/2 rounded-full bg-karma-bear/[0.03] blur-[120px]" />
        </div>
      </body>
    </html>
  );
}
