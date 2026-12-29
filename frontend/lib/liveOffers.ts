import type { AdminOffer, AdminOfferColorTheme } from "@/lib/admin/types";
import {
  HERO_OFFER_BANNERS,
  SPOTLIGHT_OFFERS,
  STRIP_OFFERS,
  type HeroOfferBanner,
  type SpotlightOfferCard,
  type StripOffer,
} from "./offers";

export const LIVE_OFFERS_STORAGE_KEY = "ntm_live_offers_v1";
export const LIVE_OFFERS_EVENT = "ntm-offers-updated";

function mapHeroTheme(colorTheme: AdminOfferColorTheme): HeroOfferBanner["theme"] {
  switch (colorTheme) {
    case "blue":
      return "warm-light";
    case "emerald":
      return "mint";
    case "purple":
      return "slate";
    case "orange":
    default:
      return "charcoal";
  }
}

function mapStripTheme(colorTheme: AdminOfferColorTheme): StripOffer["colorTheme"] {
  switch (colorTheme) {
    case "blue":
      return "blue";
    case "emerald":
      return "emerald";
    case "purple":
      return "purple";
    case "orange":
    default:
      return "amber";
  }
}

function mapSpotlightAccent(
  colorTheme: AdminOfferColorTheme
): SpotlightOfferCard["accentColor"] {
  switch (colorTheme) {
    case "blue":
      return "blue";
    case "emerald":
      return "emerald";
    case "purple":
      return "purple";
    case "orange":
    default:
      return "orange";
  }
}

export function splitAdminOffersToStorefront(adminOffers: AdminOffer[]): {
  heroBanners: HeroOfferBanner[];
  stripOffers: StripOffer[];
  spotlightCards: SpotlightOfferCard[];
} {
  const activeSorted = [...adminOffers]
    .filter((o) => o.active)
    .sort((a, b) => a.displayOrder - b.displayOrder);

  const heroBanners: HeroOfferBanner[] = activeSorted
    .filter((o) => o.type === "Hero Offer Banner")
    .map((o) => ({
      id: o.id,
      eyebrow: o.badgeText,
      title: o.title,
      highlight: o.highlightText,
      subtitle: o.subtitle,
      badgeTop: o.validityLabel,
      badgeBottom: o.highlightText,
      termsNote: "Applicable on select hardware. T&C Apply.",
      image: o.image,
      ctaLabel: o.ctaLabel,
      ctaHref: o.ctaHref,
      whatsappMessage: o.whatsappMessage,
      theme: mapHeroTheme(o.colorTheme),
    }));

  const stripOffers: StripOffer[] = activeSorted
    .filter((o) => o.type === "Partner Strip Offer")
    .map((o) => ({
      id: o.id,
      tag: o.title,
      badgeCode: o.badgeText,
      headlinePrefix: "",
      headlineHighlight: o.highlightText,
      headlineSuffix: "",
      subtext: o.subtitle,
      validity: o.validityLabel,
      terms: "*T&C Apply.",
      whatsappMessage: o.whatsappMessage,
      bgImage: o.image,
      colorTheme: mapStripTheme(o.colorTheme),
    }));

  const spotlightCards: SpotlightOfferCard[] = activeSorted
    .filter((o) => o.type === "Spotlight Deal")
    .map((o) => ({
      id: o.id,
      brandTag: o.validityLabel,
      title: o.title,
      subtitle: o.subtitle || o.highlightText,
      badge: o.badgeText,
      image: o.image,
      ctaLabel: o.ctaLabel,
      href: o.ctaHref,
      accentColor: mapSpotlightAccent(o.colorTheme),
    }));

  return { heroBanners, stripOffers, spotlightCards };
}

export function getDefaultStorefrontOffers() {
  return {
    heroBanners: HERO_OFFER_BANNERS,
    stripOffers: STRIP_OFFERS,
    spotlightCards: SPOTLIGHT_OFFERS,
  };
}
