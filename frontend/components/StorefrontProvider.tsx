"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { CATEGORIES } from "@/lib/categories";
import { PRODUCTS, filterProducts } from "@/lib/products";
import { apiFetch, trackWhatsAppClick } from "@/lib/api";
import {
  LIVE_BANNERS_STORAGE_KEY,
  LIVE_CATEGORIES_STORAGE_KEY,
  LIVE_CONTACT_STORAGE_KEY,
  LIVE_PRODUCTS_STORAGE_KEY,
  LIVE_STOREFRONT_EVENT,
  LIVE_WHATSAPP_STORAGE_KEY,
  adminCategoriesToPublicCategories,
  adminProductToPublicProduct,
} from "@/lib/liveStorefront";
import { INITIAL_CONTACT_SETTINGS } from "@/lib/admin/mockData";
import {
  buildGeneralWhatsAppUrl,
  buildProductWhatsAppUrl,
  formatWhatsAppDisplay,
  type DynamicWhatsAppConfig,
} from "@/lib/whatsapp";
import type {
  AdminBanner,
  AdminCategory,
  AdminProduct,
  ContactSettingsData,
} from "@/lib/admin/types";
import type { CategoryInfo, Product } from "@/lib/types";

interface StorefrontContextValue {
  products: Product[];
  categories: CategoryInfo[];
  banners: AdminBanner[];
  whatsappConfig: DynamicWhatsAppConfig | null;
  contactSettings: ContactSettingsData;
  whatsappDisplay: string;
  getGeneralWhatsAppHref: (customMessage?: string) => string;
  getProductWhatsAppHref: (
    product: Pick<Product, "id" | "name" | "sku" | "condition">,
    origin?: string
  ) => string;
  recordWhatsAppClick: (payload: {
    productId?: string | null;
    category?: string;
    source?: string;
  }) => void;
}

const StorefrontContext = createContext<StorefrontContextValue | null>(null);

function readStorageArray<T>(key: string): T[] | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : null;
  } catch {
    return null;
  }
}

function readStorageObject<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function StorefrontProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORIES);
  const [banners, setBanners] = useState<AdminBanner[]>([]);
  const [whatsappConfig, setWhatsappConfig] =
    useState<DynamicWhatsAppConfig | null>(null);
  const [contactSettings, setContactSettings] =
    useState<ContactSettingsData>(INITIAL_CONTACT_SETTINGS);

  useEffect(() => {
    let ignore = false;

    async function syncStorefront() {
      // Yield out of synchronous effect execution to satisfy React 19 hooks lint
      await Promise.resolve();
      if (ignore) return;

      // 1. Apply any local Admin overrides in the same browser immediately
      const localProducts = readStorageArray<AdminProduct>(
        LIVE_PRODUCTS_STORAGE_KEY
      );
      if (localProducts && localProducts.length > 0) {
        setProducts(
          localProducts
            .filter((p) => p.publishStatus === "Published" && p.active)
            .map(adminProductToPublicProduct)
        );
      }

      const localCategories = readStorageArray<AdminCategory>(
        LIVE_CATEGORIES_STORAGE_KEY
      );
      if (localCategories && localCategories.length > 0) {
        setCategories(adminCategoriesToPublicCategories(localCategories));
      }

      const localBanners = readStorageArray<AdminBanner>(
        LIVE_BANNERS_STORAGE_KEY
      );
      if (localBanners) {
        setBanners(localBanners.filter((b) => b.active));
      }

      const localWa = readStorageObject<DynamicWhatsAppConfig>(
        LIVE_WHATSAPP_STORAGE_KEY
      );
      if (localWa) {
        setWhatsappConfig(localWa);
      }

      const localContact = readStorageObject<ContactSettingsData>(
        LIVE_CONTACT_STORAGE_KEY
      );
      if (localContact) {
        setContactSettings(localContact);
      }

      // 2. Query live PostgreSQL backend endpoints (authoritative across devices)
      const [prodRes, catRes, banRes, waRes, contactRes] =
        await Promise.allSettled([
          apiFetch<{ products: Product[] }>("/public/products"),
          apiFetch<{ categories: AdminCategory[] }>("/public/categories"),
          apiFetch<{ banners: AdminBanner[] }>("/public/banners"),
          apiFetch<{ settings: DynamicWhatsAppConfig | null }>(
            "/public/whatsapp-config"
          ),
          apiFetch<{ settings: ContactSettingsData | null }>(
            "/public/contact-config"
          ),
        ]);

      if (ignore) return;

      if (
        prodRes.status === "fulfilled" &&
        Array.isArray(prodRes.value.products) &&
        prodRes.value.products.length > 0
      ) {
        setProducts(prodRes.value.products);
      }

      if (
        catRes.status === "fulfilled" &&
        Array.isArray(catRes.value.categories) &&
        catRes.value.categories.length > 0
      ) {
        setCategories(
          adminCategoriesToPublicCategories(
            catRes.value.categories.map((c) => ({
              ...c,
              enabled: true,
              subcategories: Array.isArray(c.subcategories)
                ? c.subcategories
                : [],
            }))
          )
        );
      }

      if (
        banRes.status === "fulfilled" &&
        Array.isArray(banRes.value.banners) &&
        banRes.value.banners.length > 0
      ) {
        setBanners(banRes.value.banners);
      }

      if (waRes.status === "fulfilled" && waRes.value.settings) {
        setWhatsappConfig(waRes.value.settings);
      }

      if (contactRes.status === "fulfilled" && contactRes.value.settings) {
        setContactSettings(contactRes.value.settings);
      }
    }

    void syncStorefront();

    const handleUpdate = () => {
      void syncStorefront();
    };
    window.addEventListener("storage", handleUpdate);
    window.addEventListener(LIVE_STOREFRONT_EVENT, handleUpdate);
    return () => {
      ignore = true;
      window.removeEventListener("storage", handleUpdate);
      window.removeEventListener(LIVE_STOREFRONT_EVENT, handleUpdate);
    };
  }, []);

  const whatsappDisplay = useMemo(
    () =>
      whatsappConfig?.businessNumber
        ? formatWhatsAppDisplay(whatsappConfig)
        : contactSettings.phoneDisplay || formatWhatsAppDisplay(null),
    [contactSettings.phoneDisplay, whatsappConfig]
  );

  const getGeneralWhatsAppHref = useCallback(
    (customMessage?: string) =>
      buildGeneralWhatsAppUrl(customMessage, whatsappConfig),
    [whatsappConfig]
  );

  const getProductWhatsAppHref = useCallback(
    (
      product: Pick<Product, "id" | "name" | "sku" | "condition">,
      origin?: string
    ) => buildProductWhatsAppUrl(product, origin, whatsappConfig),
    [whatsappConfig]
  );

  const recordWhatsAppClick = useCallback(
    (payload: {
      productId?: string | null;
      category?: string;
      source?: string;
    }) => {
      void trackWhatsAppClick(payload);
    },
    []
  );

  const value = useMemo<StorefrontContextValue>(
    () => ({
      products,
      categories,
      banners,
      whatsappConfig,
      contactSettings,
      whatsappDisplay,
      getGeneralWhatsAppHref,
      getProductWhatsAppHref,
      recordWhatsAppClick,
    }),
    [
      products,
      categories,
      banners,
      whatsappConfig,
      contactSettings,
      whatsappDisplay,
      getGeneralWhatsAppHref,
      getProductWhatsAppHref,
      recordWhatsAppClick,
    ]
  );

  return (
    <StorefrontContext.Provider value={value}>
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront() {
  const ctx = useContext(StorefrontContext);
  if (!ctx) {
    return {
      products: PRODUCTS,
      categories: CATEGORIES,
      banners: [] as AdminBanner[],
      whatsappConfig: null,
      contactSettings: INITIAL_CONTACT_SETTINGS,
      whatsappDisplay: formatWhatsAppDisplay(null),
      getGeneralWhatsAppHref: (msg?: string) => buildGeneralWhatsAppUrl(msg),
      getProductWhatsAppHref: (
        p: Pick<Product, "id" | "name" | "sku" | "condition">,
        origin?: string
      ) => buildProductWhatsAppUrl(p, origin),
      recordWhatsAppClick: (payload: {
        productId?: string | null;
        category?: string;
        source?: string;
      }) => {
        void trackWhatsAppClick(payload);
      },
      filterProducts,
    };
  }
  return ctx;
}
