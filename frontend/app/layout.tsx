import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Browse checked new, refurbished, and used laptops, desktop PCs, gaming PCs, monitors, and accessories at NAMMA TECH MART.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#24364B] selection:bg-[#3478C8]/20 selection:text-[#24364B]">
        {children}
      </body>
    </html>
  );
}
