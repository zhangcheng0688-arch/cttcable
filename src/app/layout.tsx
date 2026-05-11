import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-geist-sans",
});

export const metadata: Metadata = {
  title: {
    default: "China Flame Retardant Cable & Low Smoke Zero Halogen Cable Manufacturer | CTT CABLE",
    template: "%s | CTT CABLE - China Cable Manufacturer"
  },
  description: "Shenzhen Chengtiantai Cable Industry Development Co., Ltd. - China manufacturer of flame retardant cable, LSZH cable, XLPE power cable, copper building wire, solar cable. 40+ years of excellence. Factory direct pricing.",
  keywords: ["flame retardant cable", "LSZH cable", "XLPE power cable", "copper building wire", "solar cable", "China cable manufacturer", "control cable", "armoured cable"],
  openGraph: {
    title: "CTT CABLE - China Quality Cable Manufacturer",
    description: "40+ years of cable manufacturing excellence. Flame retardant, LSZH, XLPE, solar, and control cables.",
    url: "https://www.cttcable.com",
    siteName: "CTT CABLE",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <Header />
        <main className="min-h-screen pt-16 md:pt-20">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
