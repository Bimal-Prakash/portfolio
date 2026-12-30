import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bimal P.B — Applied AI Developer",
  description:
    "AI and Data Science graduate building LLM agents, RAG systems, voice agents, and reliable full-stack applications in TypeScript, Python, and Next.js.",
  openGraph: {
    title: "Bimal P.B — Applied AI Developer",
    description:
      "I build LLM agents and AI systems that are reliable, tested, and fast.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} ${plusJakarta.variable}`}>
      <body>{children}</body>
    </html>
  );
}
