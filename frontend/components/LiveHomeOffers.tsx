"use client";

import Link from "next/link";
import { ArrowRight, Tag } from "lucide-react";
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
    <section className="overflow-x-clip py-8 sm:py-14 bg-[#EAF3FC] border-y border-[#D9E1EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-5 sm:space-y-7">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#3478C8] px-3 py-1 text-[10px] sm:text-xs font-extrabold uppercase tracking-wider text-white shadow-xs">
                <Tag className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                <span>Special Offers</span>
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#24364B]">
                Today&apos;s Special Offers
              </h2>
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={80}>
            <Link
              href="/offers"
              className="group inline-flex items-center gap-1.5 rounded-xl bg-white border border-[#D9E1EA] px-4 py-2 text-xs sm:text-sm font-bold text-[#3478C8] shadow-xs hover:bg-[#3478C8] hover:text-white hover:border-[#3478C8] transition-all shrink-0"
            >
              <span>View Offers</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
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
    <section className="overflow-x-clip py-8 sm:py-14 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <WatchOutOffersGrid cards={spotlightCards} />
      </div>
    </section>
  );
}
