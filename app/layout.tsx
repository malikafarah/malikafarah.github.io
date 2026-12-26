import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Space_Grotesk, Space_Mono, VT323 } from "next/font/google";
import "./globals.css";

const sans = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-sans" });
const mono = Space_Mono({ subsets: ["latin"], weight: ["400", "700"], variable: "--font-mono" });
const pix = VT323({ subsets: ["latin"], weight: "400", variable: "--font-pix" });
const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: "italic", variable: "--font-serif" });

export const metadata: Metadata = {
  title: "Malika Farah Shaik | CS Student & Aspiring Software Developer",
  description:
    "Portfolio of Malika Farah Shaik, a Computer Science student and aspiring software developer who loves backend engineering and socially impactful tech.",
  openGraph: {
    title: "Malika Farah Shaik | Portfolio",
    description: "A little corner of the internet: projects, skills and ramblings.",
  },
};

export const viewport: Viewport = { viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable} ${pix.variable} ${serif.variable}`}>
      <body>{children}</body>
    </html>
  );
}
