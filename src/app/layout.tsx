import type { Metadata } from "next";
import {
  Instrument_Serif,
  Inter,
  JetBrains_Mono,
  Pixelify_Sans,
} from "next/font/google";
import { PageTransition } from "@/components/animations/PageTransition";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { KeyboardHudBar } from "@/components/navigation/KeyboardHudBar";
import { Navbar } from "@/components/navigation/Navbar";
import { ThemeProvider } from "@/components/navigation/ThemeProvider";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
});

const pixelifySans = Pixelify_Sans({
  variable: "--font-pixel",
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif",
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "SYSTEM / 01 — Shrau",
  description:
    "Computer Engineering portfolio focused on Quality Engineering and Data Engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="terminal"
      suppressHydrationWarning
      className={`${inter.variable} ${jetbrainsMono.variable} ${pixelifySans.variable} ${instrumentSerif.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <ThemeProvider>
          <SmoothScrollProvider>
            <Navbar />
            <main className="relative z-10 flex-1 pb-14 lg:pl-44">
              <PageTransition>{children}</PageTransition>
            </main>
            <footer className="relative z-10 border-t border-border-subtle bg-background/80 pb-14 backdrop-blur-xs lg:pl-44">
              <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-xs text-muted sm:flex-row sm:px-6 lg:px-8">
                <p>SYSTEM / 01 · Shrau · Built with Next.js</p>
                <p className="text-[11px] text-muted">
                  STATUS: <span className="text-accent">NOMINAL</span>
                </p>
              </div>
            </footer>
            <KeyboardHudBar />
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
