"use client";

import { MessageCircle } from "lucide-react";
import type { Product } from "@/lib/types";
import { useStorefront } from "./StorefrontProvider";

interface ProductWhatsAppButtonProps {
  product: Pick<Product, "id" | "name" | "sku" | "condition"> & {
    category?: string;
  };
  className?: string;
}

export function ProductWhatsAppButton({
  product,
  className = "",
}: ProductWhatsAppButtonProps) {
  const { getProductWhatsAppHref, whatsappConfig, recordWhatsAppClick } =
    useStorefront();
  const fallbackHref = getProductWhatsAppHref(product);
  const buttonLabel =
    whatsappConfig?.buttonText?.trim() || "Enquire on WhatsApp";

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    recordWhatsAppClick({
      productId: product.id,
      category: product.category ?? "General",
      source: "product_detail",
    });
    const liveUrl = getProductWhatsAppHref(product, window.location.origin);
    window.open(liveUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <a
      href={fallbackHref}
      onClick={handleClick}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#2563EB]/25 hover:bg-[#1D4ED8] hover:-translate-y-0.5 active:scale-95 transition-all ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span>{buttonLabel}</span>
    </a>
  );
}
