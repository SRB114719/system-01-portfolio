import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { Navbar } from "@/components/navigation/Navbar";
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

export const metadata: Metadata = {
  title: "SYSTEM / 01 — Shrau",
  description:
    "Computer Engineering portfolio focused on Quality Engineering and Data Engineering.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-[#0B0F0E] text-[#E6F0EC]">
        <Navbar />
        <main className="flex-1">{children}</main>
        <footer className="border-t border-[#22332E] bg-[#0B0F0E]">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 font-mono text-xs text-[#8FA69E] sm:flex-row sm:px-6 lg:px-8">
            <p>SYSTEM / 01 · Shrau · Built with Next.js</p>
            <p className="text-[11px] text-[#8FA69E]/70">
              STATUS: <span className="text-[#7FE3B3]">NOMINAL</span>
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
