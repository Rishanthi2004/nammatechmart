import type { AdminCategory, AdminProduct, WhatsAppSettingsData } from "@/lib/admin/types";
import type { CategoryInfo, Product, ProductCategory } from "@/lib/types";
import { CATEGORIES } from "@/lib/categories";

export const LIVE_PRODUCTS_STORAGE_KEY = "ntm_live_products_v1";
export const LIVE_CATEGORIES_STORAGE_KEY = "ntm_live_categories_v1";
export const LIVE_WHATSAPP_STORAGE_KEY = "ntm_live_whatsapp_v1";
export const LIVE_CONTACT_STORAGE_KEY = "ntm_live_contact_v1";
export const LIVE_BANNERS_STORAGE_KEY = "ntm_live_banners_v1";

export const LIVE_STOREFRONT_EVENT = "ntm-storefront-updated";

export function dispatchLiveStorefrontUpdate(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(LIVE_STOREFRONT_EVENT));
}

export function adminProductToPublicProduct(p: AdminProduct): Product {
  return {
    id: p.id,
    name: p.name,
    brand: p.brand,
    model: p.model,
    category: p.category as ProductCategory,
    condition: p.condition,
    processor: p.processor || "N/A",
    ram: p.ram || "N/A",
    storage: p.storageCapacity || "N/A",
    graphics: p.graphics || "N/A",
    display: p.displaySize || undefined,
    operatingSystem: p.operatingSystem || undefined,
    description: p.description,
    images:
      p.images && p.images.length > 0
        ? p.images
        : ["/images/prod-dell-latitude.jpg"],
    warranty:
      p.warrantyDescription ||
      `${p.warrantyDuration || "6 Months"} ${p.warrantyProvider || "NAMMA TECH MART"}`,
    availability: p.availability,
    sku: p.sku,
    featured: p.featured,
    createdAt: p.createdAt,
  };
}

export function adminCategoriesToPublicCategories(
  categories: AdminCategory[]
): CategoryInfo[] {
  const hrefMap = new Map(CATEGORIES.map((c) => [c.name, c.href]));
  const descMap = new Map(CATEGORIES.map((c) => [c.name, c.shortDescription]));

  return [...categories]
    .filter((c) => c.enabled)
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((c) => ({
      id: c.id,
      name: c.name as ProductCategory,
      shortDescription:
        descMap.get(c.name as ProductCategory) ??
        (c.subcategories.length > 0
          ? c.subcategories.slice(0, 3).join(", ")
          : "Quality-checked hardware ready for dispatch"),
      image: c.image || "/images/prod-dell-latitude.jpg",
      href:
        hrefMap.get(c.name as ProductCategory) ??
        `/products?category=${encodeURIComponent(c.name)}`,
    }));
}

export function getStoredLiveWhatsApp(): WhatsAppSettingsData | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(LIVE_WHATSAPP_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WhatsAppSettingsData) : null;
  } catch {
    return null;
  }
}
