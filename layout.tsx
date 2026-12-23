import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Free Fire Top Up BD — সাশ্রয়ী মূল্যে ডায়মন্ড টপআপ",
    template: "%s | Free Fire Top Up BD",
  },
  description:
    "বাংলাদেশের গেমারদের জন্য সাশ্রয়ী মূল্যে Free Fire ডায়মন্ড টপআপ। bKash, Nagad ও Rocket পেমেন্ট সাপোর্ট, দ্রুত ডেলিভারি ও ২৪/৭ কাস্টমার কেয়ার।",
  keywords: [
    "free fire top up bd",
    "free fire diamond bd",
    "ডায়মন্ড টপআপ",
    "free fire diamond price bangladesh",
    "bKash free fire diamond",
  ],
  openGraph: {
    title: "Free Fire Top Up BD",
    description:
      "বাংলাদেশের গেমারদের জন্য সাশ্রয়ী মূল্যে Free Fire ডায়মন্ড টপআপ — দ্রুত ও নির্ভরযোগ্য।",
    type: "website",
    locale: "bn_BD",
  },
};

export const viewport: Viewport = {
  themeColor: "#06020e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="bn">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Hind+Silhuri:wght@400;500;600;700&family=Outfit:wght@500;700;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-void text-[#ece8fb] antialiased">{children}</body>
    </html>
  );
}
