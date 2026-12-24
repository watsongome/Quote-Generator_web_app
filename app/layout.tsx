import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next"
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Quote-Generator by Watson Gome",
  description: "Get a random inspirational quote with one click. Free, with no sign-up.",
  authors: [{ name: "Watson Gome", url: "https://watsongome-portfolio.vercel.app/" }],
  creator: "Watson Gome",
  verification: { google: "McjQPAO7mO2TniPwqUTKw3A8pAty9DmclwTEmRbyZHI" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
