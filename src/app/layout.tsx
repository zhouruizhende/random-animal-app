import type { Metadata, Viewport } from "next";
import { Fredoka, Nunito } from "next/font/google";

import "./globals.css";

const fredoka = Fredoka({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-fredoka",
});

const nunito = Nunito({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://randomanimalgenerator.tools"),
  title: "Random Animal Generator - Generate Random Animals with Pictures",
  description:
    "Use this free random animal generator to discover random animals with pictures, facts, categories, and fun ideas for drawing, games, classrooms, and learning.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${nunito.variable}`}>
      <body className="font-[var(--font-nunito)] antialiased">{children}</body>
    </html>
  );
}
