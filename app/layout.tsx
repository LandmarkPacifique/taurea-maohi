import type { Metadata } from "next";
import { Fraunces, Mulish } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
});

const mulish = Mulish({
  variable: "--font-mulish",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Taure'a Maōhi Transformers — Mentorat des jeunes en Polynésie",
    template: "%s · Taure'a Maōhi Transformers",
  },
  description:
    "Association de mentorat qui accompagne les jeunes māʻohi dans leur parcours : études, orientation et insertion. Devenez mentoré, mentor ou adhérez.",
  keywords: [
    "mentorat",
    "Polynésie",
    "jeunes",
    "Maohi",
    "Tahiti",
    "orientation",
    "association",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${mulish.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}
