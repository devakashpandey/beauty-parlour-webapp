import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const cormorant = Cormorant_Garamond({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aurélia — Luxury Beauty Salon & Spa",
  description:
    "Experience bespoke beauty at Aurélia. Premium hair, skin, spa, bridal, nail, and makeup services crafted by master artisans in an atmosphere of timeless elegance.",
  keywords: [
    "luxury salon",
    "beauty parlour",
    "spa",
    "bridal makeup",
    "hair salon",
    "skincare",
    "premium beauty",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        {children}
        <WhatsAppFloat />
      </body>
    </html>
  );
}

