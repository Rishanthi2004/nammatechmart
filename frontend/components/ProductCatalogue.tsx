"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ChevronRight, SlidersHorizontal, X } from "lucide-react";
import {
  filterProducts,
  getFilterOptions,
} from "@/lib/products";
import { useStorefront } from "./StorefrontProvider";
import type { ProductFilterState, SortOption } from "@/lib/types";
import { SearchBar } from "./SearchBar";
import { FilterSidebar } from "./FilterSidebar";
import { ProductGrid } from "./ProductGrid";

interface ProductCatalogueProps {
  title: string;
  description: string;
  breadcrumbLabel: string;
  lockedCategory?: string;
  categoryOptionsOverride?: string[];
  hideCategoryFilter?: boolean;
}

const DEFAULT_FILTERS: ProductFilterState = {
  search: "",
  category: "All",
  brand: "All",
  condition: "All",
  processor: "All",
  ram: "All",
  storage: "All",
  graphics: "All",
  availability: "All",
  sort: "latest",
};

export function ProductCatalogue({
  title,
  description,
  breadcrumbLabel,
  lockedCategory,
  categoryOptionsOverride,
  hideCategoryFilter = false,
}: ProductCatalogueProps) {
  const searchParams = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const initialCategory =
    lockedCategory ?? searchParams.get("category") ?? "All";
  const initialCondition = searchParams.get("condition") ?? "All";
  const initialSearch = searchParams.get("search") ?? "";
  const initialBrand = searchParams.get("brand") ?? "All";

  const paramsKey = searchParams.toString();
  const [prevParamsKey, setPrevParamsKey] = useState(paramsKey);

  const [filters, setFilters] = useState<ProductFilterState>({
    ...DEFAULT_FILTERS,
    category: initialCategory,
    condition: initialCondition,
    search: initialSearch,
    brand: initialBrand,
  });

  // Adjust filter state during render when URL query params change via navigation
  if (paramsKey !== prevParamsKey) {
    setPrevParamsKey(paramsKey);
    setFilters((prev) => ({
      ...prev,
      search: searchParams.get("search") ?? "",
      category: lockedCategory ?? searchParams.get("category") ?? "All",
      condition: searchParams.get("condition") ?? "All",
      brand: searchParams.get("brand") ?? "All",
    }));
  }

  const { products: storefrontProducts } = useStorefront();

  // Base products scoped to lockedCategory if on a dedicated page
  const scopedBaseProducts = useMemo(() => {
    if (!lockedCategory) return storefrontProducts;
    return filterProducts(storefrontProducts, { category: lockedCategory });
  }, [lockedCategory, storefrontProducts]);

  const filterOptions = useMemo(
    () => getFilterOptions(scopedBaseProducts),
    [scopedBaseProducts]
  );

  const filteredProducts = useMemo(
    () =>
      filterProducts(storefrontProducts, {
        ...filters,
        category:
          filters.category === "All" && lockedCategory
            ? lockedCategory
            : filters.category,
      }),
    [filters, lockedCategory, storefrontProducts]
  );

  const handleFilterChange = <K extends keyof ProductFilterState>(
    key: K,
    value: ProductFilterState[K]
  ) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  };

  const handleResetFilters = () => {
    setFilters({
      ...DEFAULT_FILTERS,
      category: lockedCategory ?? "All",
    });
  };

  const activeChips: { key: keyof ProductFilterState; label: string; value: string }[] = [];
  if (filters.search.trim()) {
    activeChips.push({ key: "search", label: "Search", value: filters.search.trim() });
  }
  if (!hideCategoryFilter && filters.category !== "All" && filters.category !== lockedCategory) {
    activeChips.push({ key: "category", label: "Category", value: filters.category });
  }
  if (filters.condition !== "All") {
    activeChips.push({ key: "condition", label: "Condition", value: filters.condition });
  }
  if (filters.brand !== "All") {
    activeChips.push({ key: "brand", label: "Brand", value: filters.brand });
  }
  if (filters.processor !== "All") {
    activeChips.push({ key: "processor", label: "CPU", value: filters.processor });
  }
  if (filters.ram !== "All") {
    activeChips.push({ key: "ram", label: "RAM", value: filters.ram });
  }
  if (filters.storage !== "All") {
    activeChips.push({ key: "storage", label: "Storage", value: filters.storage });
  }
  if (filters.graphics !== "All") {
    activeChips.push({ key: "graphics", label: "GPU", value: filters.graphics });
  }
  if (filters.availability !== "All") {
    activeChips.push({ key: "availability", label: "Status", value: filters.availability });
  }

  return (
    <div className="bg-[#F8FAFC] pb-12">
      {!lockedCategory ? null : (
        <div className="bg-white border-b border-neutral-200/80">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 mb-3"
            >
              <Link href="/" className="hover:text-[#3B6486] transition-colors">
                Home
              </Link>
              <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
              <span className="text-[#1E293B] font-semibold">
                {breadcrumbLabel}
              </span>
            </nav>

            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#1E293B]">
                  {title}
                </h1>
                <p className="mt-2 max-w-2xl text-sm sm:text-base text-neutral-600">
                  {description}
                </p>
              </div>
              <div className="text-xs sm:text-sm font-semibold text-neutral-500 shrink-0">
                Showing{" "}
                <span className="text-[#1E293B] font-bold">
                  {filteredProducts.length}
                </span>{" "}
                {filteredProducts.length === 1 ? "product" : "products"}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Catalogue Layout */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {/* Trending / Quick Condition Tabs Bar (matching reference layout) */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#3B6486]">
              Hardware Inventory
            </span>
            <h2 className="text-xl sm:text-2xl font-black tracking-tight text-[#1E293B]">
              {lockedCategory ? `${title} Catalogue` : "Trending & Full Catalogue"}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1 border border-neutral-200 shadow-xs">
            {(["All", "New", "Refurbished", "Second-hand"] as const).map(
              (cond) => {
                const isSelected = filters.condition === cond;
                return (
                  <button
                    key={cond}
                    type="button"
                    onClick={() => handleFilterChange("condition", cond)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all cursor-pointer ${
                      isSelected
                        ? "bg-[#3B6486] text-white shadow-xs"
                        : "text-neutral-600 hover:text-[#1E293B] hover:bg-[#F8FAFC]"
                    }`}
                  >
                    {cond === "All" ? "Show All" : cond}
                  </button>
                );
              }
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Sidebar Column */}
          <div className="lg:col-span-3">
            <FilterSidebar
              filters={filters}
              options={filterOptions}
              onChange={handleFilterChange}
              onReset={handleResetFilters}
              categoryOptions={categoryOptionsOverride}
              hideCategory={hideCategoryFilter}
              mobileOpen={mobileFiltersOpen}
              onCloseMobile={() => setMobileFiltersOpen(false)}
            />
          </div>

          {/* Results Column */}
          <div className="lg:col-span-9 space-y-5">
            {/* Search & Sort Toolbar */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl border border-neutral-200 bg-white p-3.5 sm:p-4 shadow-xs">
              <div className="flex-1">
                <SearchBar
                  value={filters.search}
                  navigateOnSubmit={false}
                  onSearchChange={(val) => handleFilterChange("search", val)}
                  placeholder="Filter by name, model, SKU, processor, RAM..."
                />
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileFiltersOpen(true)}
                  className="lg:hidden inline-flex items-center gap-2 h-10 rounded-lg border border-neutral-200 bg-[#F8FAFC] px-3.5 text-xs font-bold text-[#1E293B] hover:border-[#3B6486]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#3B6486]" />
                  <span>Filters</span>
                </button>

                <div className="flex items-center gap-2 flex-1 sm:flex-initial">
                  <label
                    htmlFor="sort-select"
                    className="hidden sm:inline text-xs font-bold text-neutral-500"
                  >
                    Sort:
                  </label>
                  <select
                    id="sort-select"
                    value={filters.sort}
                    onChange={(e) =>
                      handleFilterChange("sort", e.target.value as SortOption)
                    }
                    className="w-full sm:w-auto h-10 rounded-lg border border-neutral-200 bg-[#F8FAFC] px-3 text-xs sm:text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none cursor-pointer"
                  >
                    <option value="latest">Latest Products</option>
                    <option value="name-asc">Name A–Z</option>
                    <option value="name-desc">Name Z–A</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Active Filter Chips */}
            {activeChips.length > 0 && (
              <div className="flex flex-wrap items-center gap-2">
                {activeChips.map((chip) => (
                  <button
                    key={chip.key}
                    type="button"
                    onClick={() =>
                      handleFilterChange(
                        chip.key,
                        chip.key === "search" ? "" : "All"
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-white border border-neutral-200 px-3 py-1 text-xs font-semibold text-[#1E293B] hover:border-[#3B6486] transition-colors cursor-pointer"
                  >
                    <span className="text-neutral-400">{chip.label}:</span>
                    <span>{chip.value}</span>
                    <X className="h-3 w-3 text-neutral-400" />
                  </button>
                ))}
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="text-xs font-bold text-[#3B6486] hover:underline px-2 py-1 cursor-pointer"
                >
                  Clear all
                </button>
              </div>
            )}

            {/* Product Grid */}
            <ProductGrid
              products={filteredProducts}
              columns={3}
              onResetFilters={handleResetFilters}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
