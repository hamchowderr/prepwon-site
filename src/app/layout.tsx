import type { Metadata } from "next";
import { DM_Mono, Manrope, Newsreader } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-newsreader",
  style: ["normal", "italic"],
  axes: ["opsz"],
  display: "swap",
});
const dmMono = DM_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-dm-mono",
  display: "swap",
});

/**
 * Each page's link preview: Next fills og:title and og:description from the
 * page's own title and description, and the picture from its opengraph-image.
 * There is no og:url: Facebook sends clicks there, which would drop the ?ref=
 * code from a shared beta link.
 */
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  openGraph: { type: "website", siteName: "prepwon", locale: "en_US" },
  twitter: { card: "summary_large_image" },
  title: { default: "prepwon: Sales Call Prep for Automation and AI Agencies", template: "%s · prepwon" },
  description:
    "prepwon learns each prospect's business before you meet, gives you the questions that fill the gaps, guides you through the call, and writes the follow-up.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${manrope.variable} ${newsreader.variable} ${dmMono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
