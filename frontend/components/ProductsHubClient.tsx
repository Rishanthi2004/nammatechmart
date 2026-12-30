"use client";

import { useState } from "react";
import { LayoutGrid, Sparkles, Clock, Award } from "lucide-react";
import type { Product } from "@/lib/types";
import { ProductCatalogue } from "./ProductCatalogue";
import { FeaturedProducts } from "./FeaturedProducts";
import { LatestArrivals } from "./LatestArrivals";
import { BestValueProducts } from "./BestValueProducts";

type ProductsTab = "catalogue" | "featured" | "latest" | "best-value";

interface ProductsHubClientProps {
  initialLatestProducts: Product[];
}

export function ProductsHubClient({
  initialLatestProducts,
}: ProductsHubClientProps) {
  const [activeTab, setActiveTab] = useState<ProductsTab>("catalogue");

  const tabs: { id: ProductsTab; label: string; icon: typeof LayoutGrid }[] = [
    { id: "catalogue", label: "All Catalogue & Filters", icon: LayoutGrid },
    { id: "featured", label: "Featured Products", icon: Sparkles },
    { id: "latest", label: "Latest Arrivals", icon: Clock },
    { id: "best-value", label: "Best Value Picks", icon: Award },
  ];

  return (
    <div className="bg-[#F8FAFC]">
      {/* Dedicated Products View Switcher */}
      <div className="bg-white border-b border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-3">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`shrink-0 inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                    isActive
                      ? "bg-[#3B6486] text-white shadow-sm"
                      : "bg-[#F8FAFC] text-[#1E293B] border border-neutral-200 hover:border-[#3B6486] hover:text-[#3B6486]"
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {activeTab === "catalogue" && (
        <ProductCatalogue
          title="All Products"
          breadcrumbLabel="All Products"
          description="Explore our complete inventory of quality-checked laptops, commercial desktops, gaming PCs, monitors, accessories, and components."
        />
      )}

      {activeTab === "featured" && <FeaturedProducts />}

      {activeTab === "latest" && (
        <LatestArrivals products={initialLatestProducts} />
      )}

      {activeTab === "best-value" && <BestValueProducts />}
    </div>
  );
}
