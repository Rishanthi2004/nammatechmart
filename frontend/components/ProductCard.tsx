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
      return "bg-[#3478DB] text-white";
    case "Refurbished":
      return "bg-[#059669] text-white";
    case "Second-hand":
      return "bg-[#7C3AED] text-white";
  }
}

function getAvailabilityStyles(availability: Product["availability"]) {
  switch (availability) {
    case "In Stock":
      return "bg-[#E7F7F0] text-[#047857] border-[#A7F3D0]";
    case "Limited Stock":
      return "bg-[#FFF4D9] text-[#92400E] border-[#FDE68A]";
    case "Out of Stock":
      return "bg-[#FFE8ED] text-[#BE123C] border-[#FECDD3]";
    case "Available on Order":
    default:
      return "bg-[#E8F1FF] text-[#1D4ED8] border-[#C6DAFC]";
  }
}

export function ProductCard({ product }: ProductCardProps) {
  const { getProductWhatsAppHref, recordWhatsAppClick } = useStorefront();
  const whatsappUrl = getProductWhatsAppHref(product);

  return (
    <InteractiveCard className="h-full rounded-2xl">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white transition-all duration-300 hover:border-[#3478DB] hover:shadow-[0_18px_36px_rgba(30,41,59,0.09)]">
        {/* Product Image Stage */}
        <Link
          href={`/product/${product.id}`}
          className="relative aspect-[16/11] sm:aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC] block"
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
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              )}
              <span>{product.availability}</span>
            </span>
          </div>
        </Link>

        {/* Card Content */}
        <div className="flex flex-1 flex-col justify-between p-3.5 sm:p-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs font-semibold text-slate-500">
              <span className="rounded bg-[#E8F1FF] px-2 py-0.5 text-[11px] font-bold text-[#3478DB]">
                {product.brand}
              </span>
              <span className="truncate font-mono text-[11px] text-slate-400">
                {product.model}
              </span>
            </div>

            <Link href={`/product/${product.id}`} className="block mt-2">
              <h3 className="text-sm sm:text-base font-bold text-[#1E293B] leading-snug line-clamp-2 group-hover:text-[#3478DB] transition-colors">
                {product.name}
              </h3>
            </Link>

            {/* Concise Specs Strip */}
            <dl className="mt-3 space-y-1.5 rounded-xl bg-[#F8FAFC] p-2.5 text-xs text-slate-700 border border-[#E2E8F0]">
              <div className="flex items-center gap-2">
                <Cpu className="h-3.5 w-3.5 text-[#3478DB] shrink-0" />
                <dt className="sr-only">Processor</dt>
                <dd className="truncate font-medium">{product.processor}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MemoryStick className="h-3.5 w-3.5 text-[#059669] shrink-0" />
                <dt className="sr-only">RAM</dt>
                <dd className="truncate font-medium">{product.ram}</dd>
              </div>
              <div className="flex items-center gap-2">
                <HardDrive className="h-3.5 w-3.5 text-[#7C3AED] shrink-0" />
                <dt className="sr-only">Storage</dt>
                <dd className="truncate font-medium">{product.storage}</dd>
              </div>
            </dl>
          </div>

          {/* Action Buttons */}
          <div className="mt-4 grid grid-cols-2 gap-2 pt-1">
            <Link
              href={`/product/${product.id}`}
              className="inline-flex items-center justify-center gap-1 rounded-lg border border-[#DCE6F2] bg-white px-2.5 py-2.5 text-xs font-bold text-[#1E293B] hover:border-[#3478DB] hover:bg-[#E8F1FF]/60 hover:text-[#3478DB] active:scale-95 transition-all"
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
              className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#3478DB] px-2.5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#2663BE] active:scale-95 transition-all"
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
