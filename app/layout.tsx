import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";

// Bold geometric grotesque for display + body (the heavy headline type).
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

// Elegant serif used italic for the coral accent words in headings.
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Chris Cook · Brand Manager & Storyteller",
  description:
    "Brand manager, storyteller, and senior marketing leader. Fifteen years of brand launches, narrative work, and growth programs for consumer and B2B companies.",
  metadataBase: new URL("https://chriscook.co"),
  openGraph: {
    title: "Chris Cook · Brand Manager & Storyteller",
    description:
      "Brand, story, and growth for consumer and B2B brands. Selected works and case studies.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-bg text-ink">{children}</body>
    </html>
  );
}
