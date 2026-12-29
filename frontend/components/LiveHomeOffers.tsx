"use client";

import Link from "next/link";
import { ArrowRight, Flame } from "lucide-react";
import { useLiveOffers } from "@/hooks/useLiveOffers";
import { OfferBannerCarousel } from "./OfferBannerCarousel";
import { OfferStripCarousel } from "./OfferStripCarousel";
import { WatchOutOffersGrid } from "./WatchOutOffersGrid";
import { RevealOnScroll } from "./MotionPrimitives";

export function LiveHomeOffersBand() {
  const { heroBanners, stripOffers } = useLiveOffers();

  if (heroBanners.length === 0 && stripOffers.length === 0) {
    return null;
  }

  return (
    <section className="overflow-x-clip py-7 sm:py-12 bg-[#1E293B] border-y border-slate-700/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4 sm:space-y-6">
        <div className="flex items-end justify-between gap-3">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3B6486] px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
                <Flame className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Live Offers</span>
              </span>
              <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-4xl font-black uppercase tracking-tight text-white">
                Today&apos;s Offers
              </h2>
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={80}>
            <Link
              href="/offers"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-white/10 border border-white/20 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-extrabold text-sky-300 hover:bg-[#3B6486] hover:text-white hover:border-[#3B6486] transition-all shrink-0"
            >
              <span>View Offers</span>
              <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        {heroBanners.length > 0 && (
          <RevealOnScroll direction="left" delayMs={60}>
            <OfferBannerCarousel banners={heroBanners} />
          </RevealOnScroll>
        )}
        {stripOffers.length > 0 && (
          <RevealOnScroll direction="right" delayMs={120}>
            <OfferStripCarousel offers={stripOffers} />
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}

export function LiveHomeSpotlightBand() {
  const { spotlightCards } = useLiveOffers();

  if (spotlightCards.length === 0) {
    return null;
  }

  return (
    <section className="overflow-x-clip py-7 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <WatchOutOffersGrid cards={spotlightCards} />
      </div>
    </section>
  );
}
