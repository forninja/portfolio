import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { SmoothScroll } from "@/components/layout/SmoothScroll";

const display = localFont({
  src: "./fonts/schibsted-grotesk-latin-wght-normal.woff2",
  variable: "--f-display",
  weight: "400 900",
  display: "swap",
});
const mono = localFont({
  src: "./fonts/martian-mono-latin-wght-normal.woff2",
  variable: "--f-mono",
  weight: "300 700",
  display: "swap",
});
const sans = localFont({
  src: "./fonts/instrument-sans-latin-wght-normal.woff2",
  variable: "--f-text",
  weight: "400 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://axellbravie.vercel.app"),
  title: "Axell Bravie Jesimiel — Business Intelligence & Product",
  description:
    "Portfolio of Axell Bravie Jesimiel, an Information Systems student at BINUS University working across business intelligence, product design and web development.",
  openGraph: {
    title: "Axell Bravie Jesimiel",
    description:
      "Business intelligence, product design and web development — plus a drummer who keeps time.",
    images: ["/img/profile-card.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0d0e12",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${mono.variable} ${sans.variable}`}>
      <body>
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
