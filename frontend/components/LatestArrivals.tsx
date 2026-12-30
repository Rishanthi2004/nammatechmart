"use client";

import { useMemo, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ArrowUpRight,
  Cpu,
  HardDrive,
} from "lucide-react";
import type { Product } from "@/lib/types";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

interface LatestArrivalsProps {
  products: Product[];
}

export function LatestArrivals({
  products: initialProducts,
}: LatestArrivalsProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { products: liveProducts } = useStorefront();

  const products = useMemo(() => {
    const source = liveProducts.length > 0 ? liveProducts : initialProducts;
    return [...source]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      .slice(0, 8);
  }, [liveProducts, initialProducts]);

  const scrollByAmount = (direction: "prev" | "next") => {
    if (!trackRef.current) return;
    const offset = direction === "next" ? 320 : -320;
    trackRef.current.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section className="py-10 sm:py-16 bg-[#F8FAFC] border-y border-neutral-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-4 mb-6 sm:mb-8">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-block rounded-full bg-[#EFF6FF] border border-blue-200/80 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">
                New Stock
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Latest Arrivals
              </h2>
            </div>
          </RevealOnScroll>

          <RevealOnScroll direction="right" delayMs={80}>
            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => scrollByAmount("prev")}
                aria-label="Scroll latest arrivals left"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all cursor-pointer shadow-xs"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => scrollByAmount("next")}
                aria-label="Scroll latest arrivals right"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#0F172A] hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-all cursor-pointer shadow-xs"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </RevealOnScroll>
        </div>

        {/* Horizontal Product Showcase */}
        <StaggerGroup
          staggerSec={0.06}
          className="no-scrollbar flex gap-5 overflow-x-auto snap-x snap-mandatory py-2"
        >
          <div ref={trackRef} className="contents">
            {products.map((product, index) => (
              <StaggerItem
                key={product.id}
                direction={index % 2 === 0 ? "left" : "right"}
                className="snap-start shrink-0 w-[235px] sm:w-[290px]"
              >
                <InteractiveCard className="h-full rounded-2xl" maxTilt={4}>
                  <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-white transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_18px_36px_rgba(15,23,42,0.1)]">
                    <Link
                      href={`/product/${product.id}`}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#F1F5F9] block"
                    >
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        sizes="290px"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="shine-sweep" />
                      <span
                        className={`absolute top-3 left-3 rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-sm ${
                          product.condition === "New"
                            ? "bg-[#0F172A]"
                            : product.condition === "Refurbished"
                            ? "bg-[#2563EB]"
                            : "bg-neutral-700"
                        }`}
                      >
                        {product.condition}
                      </span>
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-4">
                      <div>
                        <Link href={`/product/${product.id}`} className="block">
                          <h3 className="text-sm font-bold text-[#0F172A] line-clamp-2 group-hover:text-[#2563EB] transition-colors">
                            {product.name}
                          </h3>
                        </Link>
                        <div className="mt-2.5 space-y-1 text-xs text-neutral-600">
                          <p className="flex items-center gap-1.5 truncate">
                            <Cpu className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                            <span className="truncate">
                              {product.processor}
                            </span>
                          </p>
                          <p className="flex items-center gap-1.5 truncate">
                            <HardDrive className="h-3.5 w-3.5 text-[#2563EB] shrink-0" />
                            <span className="truncate">
                              {product.ram} • {product.storage}
                            </span>
                          </p>
                        </div>
                      </div>

                      <Link
                        href={`/product/${product.id}`}
                        className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-neutral-200 bg-[#F8FAFC] px-3 py-2 text-xs font-bold text-[#0F172A] group-hover:border-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white active:scale-95 transition-all"
                      >
                        <span>View Details</span>
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </article>
                </InteractiveCard>
              </StaggerItem>
            ))}
          </div>
        </StaggerGroup>
      </div>
    </section>
  );
}
