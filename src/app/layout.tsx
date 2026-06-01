import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#09090b",
};

export const metadata: Metadata = {
  title: {
    default: "Sare POS — Sistem Operasional untuk Bisnis Modern",
    template: "%s | Sare POS",
  },
  description:
    "Kelola penjualan, stok, tim dan laporan dari satu platform cloud. Sare POS untuk coffee shop, cafe, retail, dan UMKM modern di Indonesia.",
  keywords: [
    "POS",
    "point of sale",
    "UMKM",
    "coffee shop",
    "cafe",
    "retail",
    "inventory",
    "SaaS Indonesia",
    "Sare POS",
  ],
  authors: [{ name: "Sare POS" }],
  openGraph: {
    title: "Sare POS — Sistem Operasional untuk Bisnis Modern",
    description:
      "Kelola penjualan, stok, tim dan laporan dari satu platform cloud.",
    type: "website",
    locale: "id_ID",
    siteName: "Sare POS",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sare POS — Sistem Operasional untuk Bisnis Modern",
    description:
      "Kelola penjualan, stok, tim dan laporan dari satu platform cloud.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-zinc-950 font-sans text-zinc-50 antialiased">
        {children}
      </body>
    </html>
  );
}
