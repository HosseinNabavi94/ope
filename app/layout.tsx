import React from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Analytics } from "@vercel/analytics/next";
import { siteConfig } from "@/lib/site";
import "./globals.css";

/**
 * وزیرمتن به‌صورت self-host بارگذاری می‌شود تا وابستگی به Google Fonts
 * (که در ایران پایدار نیست) حذف شود.
 */
const vazirmatn = localFont({
  src: [
    { path: "../public/fonts/Vazirmatn-300.woff2", weight: "300", style: "normal" },
    { path: "../public/fonts/Vazirmatn-400.woff2", weight: "400", style: "normal" },
    { path: "../public/fonts/Vazirmatn-500.woff2", weight: "500", style: "normal" },
    { path: "../public/fonts/Vazirmatn-600.woff2", weight: "600", style: "normal" },
    { path: "../public/fonts/Vazirmatn-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-vazirmatn",
  display: "swap",
  preload: true,
  fallback: ["Tahoma", "system-ui", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#080838" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "اوپه",
    "رستوران مدیترانه‌ای",
    "کباب ایرانی",
    "رستوران لوکس تهران",
    "کباب برگ",
    "مزه مدیترانه‌ای",
    "سفارش آنلاین غذا",
    "Ope restaurant",
  ],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: [
      {
        url: "/images/ope/hero-main.jpg",
        width: 1800,
        height: 2200,
        alt: "میز شام مدیترانه‌ای رستوران اوپه",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/images/ope/hero-main.jpg"],
  },
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    apple: "/apple-icon.png",
  },
  generator: "Next.js",
};

/** داده ساختاریافته رستوران برای نتایج غنی گوگل */
const restaurantJsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: siteConfig.name,
  alternateName: siteConfig.nameLatin,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/images/ope/hero-main.jpg`,
  telephone: siteConfig.phoneHref,
  servesCuisine: ["مدیترانه‌ای", "ایرانی", "کباب"],
  priceRange: "$$$",
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address,
    addressLocality: "تهران",
    addressCountry: "IR",
  },
  openingHours: "Mo-Su 12:00-24:00",
  acceptsReservations: true,
  potentialAction: {
    "@type": "OrderAction",
    target: siteConfig.orderUrl,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${vazirmatn.variable} font-sans antialiased`}>
        {children}
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(restaurantJsonLd) }}
        />
        <Analytics />
      </body>
    </html>
  );
}
