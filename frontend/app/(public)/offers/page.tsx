import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight, ArrowRight, Sparkles } from "lucide-react";
import { LiveOffersPageBody } from "@/components/LiveOffersPageBody";
import { LiveOfferPicksSection } from "@/components/LiveOfferPicksSection";
import { WhatsAppBanner } from "@/components/WhatsAppBanner";

export const metadata: Metadata = {
  title: "Offers & Tech Deals",
  description:
    "Explore exclusive hardware offers, exchange bonuses, EMI options, refurbished laptop specials, and custom PC bundles at NAMMA TECH MART.",
};

export default function OffersPage() {
  return (
    <div className="bg-[#F8F8F8] min-h-screen">
      {/* Page Title & Breadcrumb */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 mb-3"
          >
            <Link href="/" className="hover:text-[#F29935] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-[#252525] font-semibold">Offers</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#F29935] mb-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>NAMMA TECH MART Exclusives</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#252525]">
                Current Offers &amp; Tech Campaigns
              </h1>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-neutral-600">
                Save smarter on certified refurbished business laptops, new
                ultrabooks, custom RTX gaming rigs, monitors, and storage
                upgrades. Enquire on WhatsApp for today&apos;s best quote.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#252525] hover:text-[#F29935] transition-colors shrink-0"
            >
              <span>Browse Full Catalogue</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Live Offer Sections */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10 sm:space-y-12">
        <LiveOffersPageBody />
        <LiveOfferPicksSection />
      </div>

      <WhatsAppBanner />
    </div>
  );
}
