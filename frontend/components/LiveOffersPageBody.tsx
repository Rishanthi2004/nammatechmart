"use client";

import Link from "next/link";
import { Tag } from "lucide-react";
import { useLiveOffers } from "@/hooks/useLiveOffers";
import { OfferBannerCarousel } from "./OfferBannerCarousel";
import { OfferStripCarousel } from "./OfferStripCarousel";
import { WatchOutOffersGrid } from "./WatchOutOffersGrid";
import { RevealOnScroll } from "./MotionPrimitives";

export function LiveOffersPageBody() {
  const { heroBanners, stripOffers, spotlightCards } = useLiveOffers();
  const hasAnyOffers =
    heroBanners.length > 0 ||
    stripOffers.length > 0 ||
    spotlightCards.length > 0;

  if (!hasAnyOffers) {
    return (
      <RevealOnScroll direction="up">
        <div className="rounded-2xl border border-dashed border-neutral-300 bg-white py-14 px-6 text-center space-y-3">
          <Tag className="h-10 w-10 text-[#3478DB] mx-auto" />
          <h2 className="text-lg font-extrabold text-[#1E293B]">
            No Active Offers Right Now
          </h2>
          <p className="text-sm text-neutral-500 max-w-md mx-auto">
            All current campaigns are paused. Browse our full product catalogue or
            message us on WhatsApp for the latest deals.
          </p>
          <Link
            href="/products"
            className="inline-flex rounded-xl bg-[#3478DB] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#2663BE]"
          >
            Explore All Products
          </Link>
        </div>
      </RevealOnScroll>
    );
  }

  return (
    <>
      {heroBanners.length > 0 && (
        <RevealOnScroll direction="left">
          <OfferBannerCarousel banners={heroBanners} />
        </RevealOnScroll>
      )}
      {stripOffers.length > 0 && (
        <RevealOnScroll direction="right" delayMs={100}>
          <OfferStripCarousel offers={stripOffers} />
        </RevealOnScroll>
      )}
      {spotlightCards.length > 0 && (
        <WatchOutOffersGrid cards={spotlightCards} />
      )}
    </>
  );
}
