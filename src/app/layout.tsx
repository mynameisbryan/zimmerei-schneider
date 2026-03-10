import type { Metadata } from "next";
import { Manrope, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const body = Manrope({ subsets: ["latin"], variable: "--font-body", display: "swap" });
const heading = Space_Grotesk({ subsets: ["latin"], variable: "--font-heading", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "Zimmerei & Holzbau Schneider OHG — Individuelle Holzbaulösungen",
  description: "Zimmerei & Holzbau Schneider aus Leubsdorf — Denkmalpflege, Holzrahmenbau, Holzbau und Holzmöbel. Geprüfter Restaurator im Zimmererhandwerk.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning className={`${body.variable} ${heading.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
