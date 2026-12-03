import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "./components/footer";
import { Suspense } from "react";
import { ScrollMotion } from "./components/scroll-motion";
import "lenis/dist/lenis.css";
import { SiteHeader } from "./components/header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "yoona — Fashion moves fast. Think one step ahead.",
  description:
    "Human creativity. Connected intelligence. Meet the AI agents bringing your fashion brand’s creativity, data, and teams together.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SiteHeader />
        {children}
        <SiteFooter />
        <Suspense fallback={null}>
          <ScrollMotion />
        </Suspense>
      </body>
    </html>
  );
}
