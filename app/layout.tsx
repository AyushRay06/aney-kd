import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from "@clerk/nextjs";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "PriceWala - Compare Prices Across India's Top Shopping Sites",
  description:
    "Find the best deals and compare prices from Amazon, Flipkart, Myntra, and more. Save thousands on electronics, fashion, home appliances, and everything you need.",
  keywords:
    "price comparison, online shopping India, best deals, discount shopping, Amazon Flipkart comparison",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider>
      <html lang="en">
        <body
          className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-linear-to-br from-blue-50 via-white to-orange-50`}
        >
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
