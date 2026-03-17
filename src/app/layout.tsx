import type { Metadata } from "next";
import { Outfit, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import SessionProvider from "@/components/providers/SessionProvider";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Sabah Treasures | Authentic Borneo Handcrafted Products",
    template: "%s | Sabah Treasures",
  },
  description:
    "Discover authentic handcrafted products from Sabah, Malaysian Borneo. From traditional textiles and handicrafts to local delicacies, celebrate the rich cultural heritage of North Borneo.",
  keywords: [
    "Sabah",
    "Borneo",
    "handcrafted",
    "Malaysian",
    "handicrafts",
    "textiles",
    "local products",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${outfit.variable} ${inter.variable} antialiased`}>
        <SessionProvider>
          <Header />
          <main className="min-h-screen">{children}</main>
          <Footer />
        </SessionProvider>
      </body>
    </html>
  );
}

