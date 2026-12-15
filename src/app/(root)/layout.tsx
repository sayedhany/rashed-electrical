import { cairo, outfit } from "@/lib/fonts";
import { getSharedRootMetadata, sharedViewport } from "@/lib/seo";
import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "../globals.css";

export const metadata: Metadata = getSharedRootMetadata();
export const viewport: Viewport = sharedViewport;

export default function RootEntryLayout({
  children,
}: {
  children: ReactNode;
}) {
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
