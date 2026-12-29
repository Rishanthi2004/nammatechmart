import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { LiveOffersPageBody } from "@/components/LiveOffersPageBody";
import { LiveOfferPicksSection } from "@/components/LiveOfferPicksSection";
import { WhatsAppBanner } from "@/components/WhatsAppBanner";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Offers & Tech Deals",
  description:
    "Explore exclusive hardware offers, exchange bonuses, EMI options, refurbished laptop specials, and custom PC bundles at NAMMA TECH MART.",
};

export default function OffersPage() {
  return (
    <div className="bg-[#F5F7FA] min-h-screen">
      {/* Page Title & Breadcrumb */}
      <div className="bg-gradient-to-b from-[#E8F1FF]/55 to-white border-b border-[#DCE6F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-slate-500 mb-3"
          >
            <Link href="/" className="hover:text-[#3478DB] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-[#1E293B] font-semibold">Offers</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <RevealOnScroll direction="left" once>
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF0E5] border border-[#FDBA74] px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#C2410C] mb-2">
                  <Sparkles className="h-3.5 w-3.5" />
                  <span>Special Deals</span>
                </div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1E293B]">
                  Current Offers
                </h1>
                <p className="mt-1.5 text-sm text-slate-600">
                  Save on laptops, custom PCs, and upgrades.
                </p>
              </div>
            </RevealOnScroll>
            <RevealOnScroll direction="right" delayMs={80} once>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#3478DB] transition-colors shrink-0"
              >
                <span>View Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </RevealOnScroll>
          </div>
        </div>
      </div>

      {/* Live Offer Sections */}
      <div className="bg-gradient-to-br from-[#E8F1FF] via-[#F5F9FF] to-[#E8F1FF] border-b border-[#C6DAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-8 sm:space-y-10">
          <LiveOffersPageBody />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <LiveOfferPicksSection />
      </div>

      <WhatsAppBanner />
    </div>
  );
}
