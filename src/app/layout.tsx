import { Cairo, Outfit } from "next/font/google";
import { assetPath } from "@/lib/paths";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

export const metadata: Metadata = {
  applicationName: "SH Electrical & Control Systems",
  manifest: assetPath("/site.webmanifest"),
  icons: {
    icon: [
      { url: assetPath("/favicon.ico"), sizes: "any" },
      { url: assetPath("/favicon.svg"), type: "image/svg+xml" },
      { url: assetPath("/icons/icon-16.png"), sizes: "16x16", type: "image/png" },
      { url: assetPath("/icons/icon-32.png"), sizes: "32x32", type: "image/png" },
      { url: assetPath("/icons/icon-192.png"), sizes: "192x192", type: "image/png" },
      { url: assetPath("/icons/icon-512.png"), sizes: "512x512", type: "image/png" },
    ],
    shortcut: assetPath("/favicon.ico"),
    apple: [
      {
        url: assetPath("/icons/apple-touch-icon.png"),
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#0F233C",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="ar"
      dir="rtl"
      className={`${outfit.variable} ${cairo.variable} h-full`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-white text-navy antialiased"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
