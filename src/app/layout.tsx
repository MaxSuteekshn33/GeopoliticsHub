import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://geopolitics-hub.vercel.app"),
  title: {
    default: "GeopoliticsHub — Geopolitics, Simplified",
    template: "%s | GeopoliticsHub",
  },
  description:
    "Understand the terms, trade agreements, organisations and events shaping the world — a geopolitics dictionary, India trade database and news intelligence platform, built for anyone curious about the world.",
  openGraph: {
    title: "GeopoliticsHub — Geopolitics, Simplified",
    description:
      "Understand the terms, trade agreements, organisations and events shaping the world.",
    siteName: "GeopoliticsHub",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GeopoliticsHub — Geopolitics, Simplified",
    description:
      "Understand the terms, trade agreements, organisations and events shaping the world.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">
        <Nav />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
