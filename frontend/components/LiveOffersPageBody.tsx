"use client";

import Link from "next/link";
import { Tag } from "lucide-react";
import { useLiveOffers } from "@/hooks/useLiveOffers";
import { OfferBannerCarousel } from "./OfferBannerCarousel";
import { OfferStripCarousel } from "./OfferStripCarousel";
import { WatchOutOffersGrid } from "./WatchOutOffersGrid";

export function LiveOffersPageBody() {
  const { heroBanners, stripOffers, spotlightCards } = useLiveOffers();
  const hasAnyOffers =
    heroBanners.length > 0 ||
    stripOffers.length > 0 ||
    spotlightCards.length > 0;

  if (!hasAnyOffers) {
    return (
      <div className="rounded-2xl border border-dashed border-neutral-300 bg-white py-14 px-6 text-center space-y-3">
        <Tag className="h-10 w-10 text-[#6D7257] mx-auto" />
        <h2 className="text-lg font-extrabold text-[#16181B]">
          No Active Offers Right Now
        </h2>
        <p className="text-sm text-neutral-500 max-w-md mx-auto">
          All current campaigns are paused. Browse our full product catalogue or
          message us on WhatsApp for the latest deals.
        </p>
        <Link
          href="/products"
          className="inline-flex rounded-xl bg-[#6D7257] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#565A44]"
        >
          Explore All Products
        </Link>
      </div>
    );
  }

  return (
    <>
      {heroBanners.length > 0 && <OfferBannerCarousel banners={heroBanners} />}
      {stripOffers.length > 0 && <OfferStripCarousel offers={stripOffers} />}
      {spotlightCards.length > 0 && (
        <WatchOutOffersGrid cards={spotlightCards} />
      )}
    </>
  );
}
