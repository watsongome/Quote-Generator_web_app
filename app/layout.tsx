import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const siteUrl = "https://quote-generatorwebapp.vercel.app";
const description = "Get a random inspirational quote with one click. Free, with no sign-up.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Quote-Generator",
    title: "Quote-Generator by Watson Gome",
    description,
  },
  twitter: { card: "summary_large_image" },
  title: "Quote-Generator by Watson Gome",
  description,
  authors: [{ name: "Watson Gome", url: "https://watsongome-portfolio.vercel.app/" }],
  creator: "Watson Gome",
  verification: { google: "McjQPAO7mO2TniPwqUTKw3A8pAty9DmclwTEmRbyZHI" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Quote-Generator",
  url: siteUrl,
  description,
  applicationCategory: "LifestyleApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
  author: { "@type": "Person", name: "Watson Gome", url: "https://watsongome-portfolio.vercel.app/" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
