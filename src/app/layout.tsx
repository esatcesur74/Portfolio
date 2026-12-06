import type { Metadata } from "next";
import { Archivo, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-sans", display: "swap", axes: ["opsz"] });
const display = Archivo({ subsets: ["latin", "latin-ext"], variable: "--font-display", display: "swap", axes: ["wdth"] });
const mono = JetBrains_Mono({ subsets: ["latin", "latin-ext"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Esat Cesur | Frontend-Heavy Fullstack Developer",
  description: "CESUR® Web Goods: the portfolio and selected work of Esat Cesur, a frontend-heavy fullstack developer based in Oslo.",
  icons: { icon: "/images/realisticsiyah3.png" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${display.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
