import type { Metadata } from "next";
import { Sora, Manrope } from "next/font/google";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { ScrollTriggerRefresh } from "@/components/motion/ScrollTriggerRefresh";
import "./globals.css";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-sora",
  weight: ["500", "600", "700"],
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "Alpha Digi AI Accountants",
    template: `%s | Alpha Digi AI`,
  },
  description:
    "Chartered Accountants for individuals and business owners — combining chartered expertise with AI-driven insight.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sora.variable} ${manrope.variable}`}>
      <body>
        <ScrollTriggerRefresh />
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
