import type { Metadata } from "next";
import { Fraunces, Outfit } from "next/font/google";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-gift-sans",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-gift-serif",
});

export const metadata: Metadata = {
  title: "Merry Christmas",
  description: "A Christmas gift.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

export default function YeshiGiftLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={`${outfit.variable} ${fraunces.variable}`}>{children}</div>
  );
}
