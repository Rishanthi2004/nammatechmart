"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "./ProductGrid";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const CONDITION_TABS = ["All", "New", "Refurbished", "Second-hand"] as const;

export function FeaturedProducts() {
  const { products } = useStorefront();
  const [activeCondition, setActiveCondition] =
    useState<(typeof CONDITION_TABS)[number]>("All");

  const visibleProducts = useMemo(() => {
    const base =
      activeCondition === "All"
        ? products.filter((p) => p.featured)
        : products.filter((p) => p.condition === activeCondition);
    return (base.length > 0 ? base : products).slice(0, 8);
  }, [activeCondition, products]);

  return (
    <section className="py-8 sm:py-14 bg-[#F4F5F7] border-y border-[#E4E4E7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3 sm:gap-4 mb-5 sm:mb-9">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-block rounded-full bg-white border border-[#F29935]/60 px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#272A2E]">
                Popular Choices
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#272A2E]">
                Featured Products
              </h2>
            </div>
          </RevealOnScroll>

          {/* Interactive Condition Filter Tabs */}
          <RevealOnScroll direction="right" delayMs={80}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div
                role="tablist"
                aria-label="Filter featured products by condition"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1 border border-[#E4E4E7] shadow-xs"
              >
                {CONDITION_TABS.map((tab) => {
                  const isActive = activeCondition === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCondition(tab)}
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${isActive
                        ? "bg-[#F29935] text-white shadow-sm"
                        : "text-[#272A2E]/75 hover:text-[#272A2E] hover:bg-[#F4F5F7]"
                        }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#272A2E] hover:text-[#F29935] transition-colors"
              >
                <span>View Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </RevealOnScroll>
        </div>

        <div key={activeCondition}>
          <ProductGrid products={visibleProducts} columns={4} mobileHorizontal />
        </div>
      </div>
    </section>
  );
}
