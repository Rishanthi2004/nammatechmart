import type { Metadata } from "next";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/config";

export const metadata: Metadata = {
  title: {
    default: `${SITE_CONFIG.brandName} | ${SITE_CONFIG.tagline}`,
    template: `%s | ${SITE_CONFIG.brandName}`,
  },
  description:
    "Explore new, refurbished and second-hand laptops, desktops, gaming PCs, monitors and computer accessories at NAMMA TECH MART. Quality checked hardware with direct WhatsApp support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[#252525] selection:bg-[#F29935]/20 selection:text-[#252525]">
        {children}
      </body>
    </html>
  );
}
