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
    <section className="py-10 sm:py-16 bg-[#F8FAFC] border-y border-neutral-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6 sm:mb-9">
          <RevealOnScroll direction="left">
            <div>
              <span className="inline-block rounded-full bg-[#EFF6FF] border border-blue-200/80 px-3 py-0.5 text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">
                Catalog Highlights
              </span>
              <h2 className="mt-1.5 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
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
                className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-white p-1 border border-neutral-200 shadow-xs"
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
                      className={`rounded-lg px-3.5 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#2563EB] text-white shadow-sm"
                          : "text-neutral-600 hover:text-[#0F172A] hover:bg-[#F8FAFC]"
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>

              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-sm font-bold text-[#0F172A] hover:text-[#2563EB] transition-colors"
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
