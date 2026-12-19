import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Jonathan Haposan Simanjuntak | Junior Full-Stack Developer";
const description = "I’m a full-stack developer in South Tangerang, Indonesia. Explore CS-HUB, the shared WhatsApp inbox I’m building for small support teams, and my other projects.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website", locale: "en_US" },
  authors: [{ name: "Jonathan Haposan Simanjuntak" }],
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/fonts/latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/fonts/font.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
