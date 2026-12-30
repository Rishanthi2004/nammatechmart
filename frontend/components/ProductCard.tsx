"use client";

import Link from "next/link";
import Image from "next/image";
import { Cpu, MessageCircle, ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { InteractiveCard } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface ProductCardProps {
  product: Product;
}

function getConditionStyles(condition: Product["condition"]) {
  switch (condition) {
    case "New":
      return "bg-[#141619] text-white";
    case "Refurbished":
      return "bg-[#F29935] text-white";
    case "Second-hand":
      return "bg-neutral-700 text-white";
  }
}

function getAvailabilityStyles(availability: Product["availability"]) {
  switch (availability) {
    case "In Stock":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    case "Limited Stock":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Out of Stock":
      return "bg-red-50 text-red-700 border-red-200";
    case "Available on Order":
    default:
      return "bg-neutral-100 text-neutral-700 border-neutral-200";
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const { getProductWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const whatsappUrl = getProductWhatsAppHref(product);

  return (
    <InteractiveCard className="h-full rounded-2xl" maxTilt={4}>
      <article className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-3.5 sm:p-4 transition-all duration-300 hover:border-[#F29935]/75 hover:shadow-[0_20px_42px_rgba(22, 24, 27,0.12)]">
        <div>
          {/* Top Bar: Minimal Category Eyebrow + Stock Status */}
          <div className="flex items-center justify-between gap-2 pb-2.5">
            <span className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-neutral-400 truncate">
              {product.brand} • {product.category}
            </span>
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold shrink-0 ${getAvailabilityStyles(
                product.availability
              )}`}
            >
              {product.availability === "In Stock" && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
              <span>{product.availability}</span>
            </span>
          </div>

          {/* Centered Studio Product Stage */}
          <Link
            href={`/product/${product.id}`}
            className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F4F5F7] border border-neutral-100 block"
          >
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
            />
            <span aria-hidden="true" className="shine-sweep" />
          </Link>

          {/* Condition Pill + Model */}
          <div className="mt-3 flex items-center justify-between gap-2">
            <span
              className={`inline-flex items-center rounded-md px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider ${getConditionStyles(
                product.condition
              )}`}
            >
              {product.condition}
            </span>
            <span className="truncate font-mono text-[10px] font-semibold text-neutral-400">
              {product.model}
            </span>
          </div>

          {/* Product Title */}
          <Link href={`/product/${product.id}`} className="block mt-2">
            <h3 className="text-sm sm:text-[15px] font-extrabold text-[#141619] leading-snug line-clamp-2 group-hover:text-[#F29935] transition-colors">
              {product.name}
            </h3>
          </Link>

          {/* Concise Hardware Specs */}
          <div className="mt-2.5 flex items-start gap-1.5 rounded-lg bg-[#F4F5F7] px-2.5 py-2 text-[11px] font-medium text-neutral-600 border border-neutral-100">
            <Cpu className="h-3.5 w-3.5 text-[#F29935] shrink-0 mt-0.5" />
            <span className="line-clamp-2 leading-snug">
              {product.processor} • {product.ram} • {product.storage}
            </span>
          </div>
        </div>

        {/* Bottom Action Row (Details + WhatsApp CTA, no prices) */}
        <div className="mt-3.5 pt-3 border-t border-neutral-100 flex items-center justify-between gap-2">
          <Link
            href={`/product/${product.id}`}
            className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-neutral-200 bg-[#F4F5F7] px-2.5 py-2 text-xs font-bold text-[#141619] hover:border-[#141619] hover:bg-white active:scale-95 transition-all"
          >
            <span>Details</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
          <a
            href={whatsappUrl}
            onClick={() =>
              recordWhatsAppClick({
                productId: product.id,
                category: product.category,
                source: "product_card",
              })
            }
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#F29935] px-2.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#DF8520] active:scale-95 transition-all"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" />
            <span>WhatsApp</span>
          </a>
        </div>
      </article>
    </InteractiveCard>
  );
}
