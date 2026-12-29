"use client";

import { useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "./ProductGrid";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function LiveOfferPicksSection() {
  const { products } = useStorefront();

  const offerProducts = useMemo(() => {
    const flagged = products.filter((p) => p.bestValue || p.featured);
    return (flagged.length >= 4 ? flagged : products).slice(0, 4);
  }, [products]);

  return (
    <section className="pt-2">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <RevealOnScroll direction="left">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#3B6486]">
              Highlighted Hardware
            </span>
            <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
              Top Offer Picks
            </h2>
          </div>
        </RevealOnScroll>
        <RevealOnScroll direction="right" delayMs={80}>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E293B] hover:text-[#3B6486] transition-colors self-start sm:self-auto"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </RevealOnScroll>
      </div>
      <ProductGrid products={offerProducts} columns={4} />
    </section>
  );
}
