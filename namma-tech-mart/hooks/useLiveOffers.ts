"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { AdminOffer } from "@/lib/admin/types";
import { API_BASE_URL } from "@/lib/api";
import {
  getDefaultStorefrontOffers,
  LIVE_OFFERS_EVENT,
  LIVE_OFFERS_STORAGE_KEY,
  splitAdminOffersToStorefront,
} from "@/lib/liveOffers";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LIVE_OFFERS_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LIVE_OFFERS_EVENT, callback);
  };
}

function getStorageSnapshot(): string | null {
  try {
    return window.localStorage.getItem(LIVE_OFFERS_STORAGE_KEY);
  } catch {
    return null;
  }
}

function getServerSnapshot(): string | null {
  return null;
}

export function useLiveOffers() {
  const localRaw = useSyncExternalStore(
    subscribeStorage,
    getStorageSnapshot,
    getServerSnapshot
  );

  const [apiOffers, setApiOffers] = useState<AdminOffer[] | null>(null);

  useEffect(() => {
    if (localRaw) return;
    let cancelled = false;

    fetch(`${API_BASE_URL}/public/offers`)
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data && Array.isArray(data.offers) && data.offers.length > 0) {
          const mapped: AdminOffer[] = data.offers.map((o: Record<string, unknown>) => ({
            id: String(o.id),
            type: o.type as AdminOffer["type"],
            badgeText: String(o.badgeText || "OFFER"),
            title: String(o.title || ""),
            highlightText: String(o.highlightText || ""),
            subtitle: String(o.subtitle || ""),
            validityLabel: String(o.validityLabel || ""),
            ctaLabel: String(o.ctaLabel || "Explore Now"),
            ctaHref: String(o.ctaHref || "/offers"),
            whatsappMessage: String(o.whatsappMessage || ""),
            image: String(o.image || "/images/hero-tech.jpg"),
            colorTheme: (o.colorTheme as AdminOffer["colorTheme"]) || "orange",
            displayOrder: Number(o.displayOrder || 1),
            active: true,
          }));
          setApiOffers(mapped);
        }
      })
      .catch(() => {
        // Fallback silently to default storefront offers when backend is not connected
      });

    return () => {
      cancelled = true;
    };
  }, [localRaw]);

  if (localRaw) {
    try {
      const parsed = JSON.parse(localRaw) as AdminOffer[];
      if (Array.isArray(parsed)) {
        return splitAdminOffersToStorefront(parsed);
      }
    } catch {
      // Ignore malformed localStorage
    }
  }

  if (apiOffers) {
    return splitAdminOffersToStorefront(apiOffers);
  }

  return getDefaultStorefrontOffers();
}
