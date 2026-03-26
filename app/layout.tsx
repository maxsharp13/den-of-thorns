import type { Metadata } from "next";
import { Geist, Geist_Mono, UnifrakturCook } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gothicFont = UnifrakturCook({
  weight: "700",
  subsets: ["latin"],
  variable: "--font-gothic",
});

export const metadata: Metadata = {
  title: "Den of Thorns",
  description: "Streetwear brand",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${gothicFont.variable} antialiased bg-[#0D0D0D] relative overflow-x-hidden`}
      >
        <div className="fixed inset-0 -z-10 bg-[#0D0D0D]" />
        <div className="fixed inset-0 -z-10 opacity-10 mix-blend-overlay bg-[url('/noise.png')]" />
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top_left,rgba(185,28,28,0.3),transparent_50%)]" />
        <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_bottom_right,rgba(185,28,28,0.3),transparent_50%)]" />

        <Navbar />
        <div className="pt-24">{children}</div>
      </body>
    </html>
  );
}