import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { I18nProvider } from "@/i18n";
import { CartProvider } from "@/hooks/useCart";
import { constructMetadata } from "@/lib/seo";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = constructMetadata({
  title: "SINOSTYLE - Luxury Latin & Ballroom Dancewear",
  description: "Custom Latin dance dresses, ballroom gowns, and professional dancewear. Handcrafted with precision, delivered worldwide.",
  keywords: ["custom latin dance dresses", "ballroom dancewear", "competition dance dresses", "latin dance costumes", "ballroom gowns", "定制拉丁舞服", "摩登舞服"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#1A1A2E] text-white antialiased">
        <I18nProvider>
          <CartProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </CartProvider>
        </I18nProvider>
      </body>
    </html>
  );
}