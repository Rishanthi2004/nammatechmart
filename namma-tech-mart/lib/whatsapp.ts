import { SITE_CONFIG, WHATSAPP_NUMBER } from "./config";
import type { Product } from "./types";

export interface DynamicWhatsAppConfig {
  countryCode?: string;
  businessNumber?: string;
  defaultMessage?: string;
  productTemplate?: string;
  buttonText?: string;
}

export function resolveWhatsAppNumber(config?: DynamicWhatsAppConfig | null): string {
  if (config?.businessNumber) {
    const cleanNum = config.businessNumber.replace(/\D/g, "");
    const cleanCode = (config.countryCode ?? "91").replace(/\D/g, "");
    if (cleanNum.length >= 6) {
      return cleanNum.startsWith(cleanCode) ? cleanNum : `${cleanCode}${cleanNum}`;
    }
  }
  return WHATSAPP_NUMBER;
}

export function formatWhatsAppDisplay(config?: DynamicWhatsAppConfig | null): string {
  if (config?.businessNumber && config.businessNumber.trim().length > 0) {
    const code = (config.countryCode ?? "91").replace(/\D/g, "") || "91";
    return `+${code} ${config.businessNumber.trim()}`;
  }
  return SITE_CONFIG.whatsappDisplay;
}

export function buildProductWhatsAppUrl(
  product: Pick<Product, "id" | "name" | "sku" | "condition">,
  origin?: string,
  config?: DynamicWhatsAppConfig | null
): string {
  const baseUrl = (origin || SITE_CONFIG.siteUrl).replace(/\/$/, "");
  const productUrl = `${baseUrl}/product/${product.id}`;
  const targetNumber = resolveWhatsAppNumber(config);

  const template = config?.productTemplate?.trim();
  const message = template
    ? template
        .replace(/\{\{PRODUCT_NAME\}\}|\[Product Name\]/gi, product.name)
        .replace(/\{\{SKU\}\}|\[SKU\]/gi, product.sku)
        .replace(/\{\{CONDITION\}\}|\[Condition\]/gi, product.condition)
        .replace(/\{\{PRODUCT_URL\}\}|\[Product URL\]/gi, productUrl)
    : [
        "Hi NAMMA TECH MART,",
        "",
        "I am interested in this product.",
        "",
        `Product: ${product.name}`,
        `Product ID: ${product.sku}`,
        `Condition: ${product.condition}`,
        `Product Link: ${productUrl}`,
        "",
        "Please share the product details and best available price.",
        "",
        "Thank you.",
      ].join("\n");

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralWhatsAppUrl(
  customMessage?: string,
  config?: DynamicWhatsAppConfig | null
): string {
  const targetNumber = resolveWhatsAppNumber(config);
  const message =
    customMessage ??
    (config?.defaultMessage?.trim() ||
      [
        "Hi NAMMA TECH MART,",
        "",
        "I am looking for a computer/product recommendation.",
        "Please assist me with available options and specifications.",
        "",
        "Thank you.",
      ].join("\n"));

  return `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
}
