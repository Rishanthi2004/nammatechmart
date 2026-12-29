"use client";

import Link from "next/link";
import Image from "next/image";
import { Cpu, HardDrive, MemoryStick, MessageCircle, ArrowUpRight } from "lucide-react";
import type { Product } from "@/lib/types";
import { InteractiveCard } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface ProductCardProps {
  product: Product;
}

function getConditionStyles(condition: Product["condition"]) {
  switch (condition) {
    case "New":
      return "bg-[#343D35] text-white";
    case "Refurbished":
      return "bg-[#8FAE91] text-[#343D35]";
    case "Second-hand":
      return "bg-[#773F4A] text-white";
  }
}

function getAvailabilityStyles(availability: Product["availability"]) {
  switch (availability) {
    case "In Stock":
      return "bg-[#8FAE91]/20 text-[#343D35] border-[#8FAE91]/50";
    case "Limited Stock":
      return "bg-[#E8DFD0] text-[#343D35] border-[#C87955]/40";
    case "Out of Stock":
      return "bg-[#773F4A]/10 text-[#773F4A] border-[#773F4A]/30";
    case "Available on Order":
    default:
      return "bg-[#F7F4EA] text-[#343D35] border-[#E8DFD0]";
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const { getProductWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const whatsappUrl = getProductWhatsAppHref(product);

  return (
    <InteractiveCard className="h-full rounded-2xl">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#E8DFD0] bg-white shadow-[0_6px_20px_rgba(52,61,53,0.05)] transition-all duration-300 hover:border-[#8FAE91] hover:shadow-[0_18px_36px_rgba(52,61,53,0.11)]">
        {/* Product Image Stage */}
        <Link
          href={`/product/${product.id}`}
          className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-[#F7F4EA] block"
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />

          {/* Condition & Availability Badges */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
            <span
              className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow-sm ${getConditionStyles(
                product.condition
              )}`}
            >
              {product.condition}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm ${getAvailabilityStyles(
                product.availability
              )}`}
            >
              {product.availability === "In Stock" && (
                <span className="h-1.5 w-1.5 rounded-full bg-[#343D35] animate-pulse" />
              )}
              <span>{product.availability}</span>
            </span>
          </div>
        </Link>

        {/* Card Content */}
        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[#343D35]/70">
              <span className="rounded bg-[#8FAE91]/20 px-2 py-0.5 text-[11px] font-bold text-[#343D35]">
                {product.brand}
              </span>
              <span className="truncate font-mono text-[11px] text-[#343D35]/55">
                {product.model}
              </span>
            </div>

            <Link href={`/product/${product.id}`} className="block mt-2">
              <h3 className="text-sm sm:text-base font-bold text-[#343D35] leading-snug line-clamp-2 group-hover:text-[#C87955] transition-colors">
                {product.name}
              </h3>
            </Link>

            {/* Concise Specs Strip */}
            <dl className="mt-3 space-y-1.5 rounded-xl bg-[#F7F4EA]/75 p-2.5 text-xs text-[#343D35] border border-[#E8DFD0]">
              <div className="flex items-center gap-2">
                <Cpu className="h-3.5 w-3.5 text-[#8FAE91] shrink-0" />
                <dt className="sr-only">Processor</dt>
                <dd className="truncate font-medium">{product.processor}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MemoryStick className="h-3.5 w-3.5 text-[#8FAE91] shrink-0" />
                <dt className="sr-only">RAM</dt>
                <dd className="truncate font-medium">{product.ram}</dd>
              </div>
              <div className="flex items-center gap-2">
                <HardDrive className="h-3.5 w-3.5 text-[#8FAE91] shrink-0" />
                <dt className="sr-only">Storage</dt>
                <dd className="truncate font-medium">{product.storage}</dd>
              </div>
            </dl>
          </div>

          {/* Action Buttons: Sage secondary View Details, Terracotta primary Get a Quote */}
          <div className="mt-4 grid grid-cols-2 gap-2 pt-1">
            <Link
              href={`/product/${product.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#8FAE91] bg-[#8FAE91]/18 px-2.5 py-2.5 text-xs font-bold text-[#343D35] hover:bg-[#8FAE91] hover:text-white active:scale-95 transition-all"
            >
              <span>View Details</span>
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
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#C87955] px-2.5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#B36744] active:scale-95 transition-all"
            >
              <MessageCircle className="h-3.5 w-3.5 shrink-0" />
              <span>Get a Quote</span>
            </a>
          </div>
        </div>
      </article>
    </InteractiveCard>
  );
}
