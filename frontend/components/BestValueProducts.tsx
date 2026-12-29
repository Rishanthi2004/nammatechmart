"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "./ProductGrid";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function BestValueProducts() {
  const { products } = useStorefront();

  const bestValue = useMemo(() => {
    const flagged = products.filter((p) => p.bestValue || p.featured);
    return (flagged.length >= 4 ? flagged : products).slice(0, 4);
  }, [products]);

  return (
    <section className="py-8 sm:py-14 bg-[#F8FAFC] border-y border-neutral-200/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between gap-3 mb-5 sm:mb-9">
          <RevealOnScroll direction="left">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#3B6486]">
                Great Deals
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                Best Value Products
              </h2>
            </div>
          </RevealOnScroll>
          <RevealOnScroll direction="right" delayMs={80}>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#3B6486] transition-colors self-start sm:self-auto"
            >
              <span>View Products</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        <ProductGrid products={bestValue} columns={4} mobileHorizontal />
      </div>
    </section>
  );
}
