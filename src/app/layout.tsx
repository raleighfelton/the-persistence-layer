import type { Metadata } from "next";
import { Cormorant, Gloock, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const gloock = Gloock({
  variable: "--font-gloock",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "The Persistence Layer — NDGSS Plotter Archive",
  description:
    "A physical gallery honoring the substrate that gives permanence to the fleeting brilliance of the AI context window. Plotter art by the Neurodivergent Generative Systems Syndicate.",
  openGraph: {
    title: "The Persistence Layer",
    description:
      "Where ephemeral thought becomes lasting physical artifact.",
    type: "website",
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
      className={`${cormorant.variable} ${gloock.variable} ${jetbrains.variable} antialiased`}
    >
      <body className="min-h-screen bg-[#faf9f6] text-zinc-900 selection:bg-zinc-900 selection:text-[#faf9f6]">
        {children}
      </body>
    </html>
  );
}
