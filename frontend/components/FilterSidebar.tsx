"use client";

import { RotateCcw, SlidersHorizontal, X } from "lucide-react";
import type { ProductFilterState } from "@/lib/types";

export interface FilterOptionsData {
  categories: string[];
  brands: string[];
  conditions: string[];
  processors: string[];
  ram: string[];
  storage: string[];
  graphics: string[];
  availability: string[];
}

interface FilterSidebarProps {
  filters: ProductFilterState;
  options: FilterOptionsData;
  onChange: <K extends keyof ProductFilterState>(
    key: K,
    value: ProductFilterState[K]
  ) => void;
  onReset: () => void;
  categoryOptions?: string[];
  hideCategory?: boolean;
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

interface FilterSelectGroupProps {
  label: string;
  value: string;
  items: string[];
  onSelect: (value: string) => void;
}

function FilterSelectGroup({
  label,
  value,
  items,
  onSelect,
}: FilterSelectGroupProps) {
  if (items.length === 0) return null;

  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onSelect(e.target.value)}
        aria-label={`Filter by ${label}`}
        className="w-full h-10 rounded-lg border border-neutral-200 bg-white px-3 text-sm font-medium text-[#1E293B] transition-colors focus:border-[#3B6486] focus:outline-none focus:ring-2 focus:ring-[#3B6486]/20 cursor-pointer"
      >
        <option value="All">All {label}</option>
        {items.map((item) => (
          <option key={item} value={item}>
            {item}
          </option>
        ))}
      </select>
    </div>
  );
}

export function FilterSidebar({
  filters,
  options,
  onChange,
  onReset,
  categoryOptions,
  hideCategory = false,
  mobileOpen = false,
  onCloseMobile,
}: FilterSidebarProps) {
  const categoriesToShow = categoryOptions ?? options.categories;

  const content = (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-neutral-200">
        <div className="flex items-center gap-2 text-sm font-extrabold text-[#1E293B]">
          <SlidersHorizontal className="h-4 w-4 text-[#3B6486]" />
          <span>Filter Hardware</span>
        </div>
        <button
          type="button"
          onClick={onReset}
          className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-500 hover:text-[#3B6486] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>Reset</span>
        </button>
      </div>

      {/* Condition Quick Pills */}
      <div className="space-y-2">
        <span className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
          Condition
        </span>
        <div className="flex flex-wrap gap-1.5">
          {["All", ...options.conditions].map((cond) => {
            const active = filters.condition === cond;
            return (
              <button
                key={cond}
                type="button"
                onClick={() => onChange("condition", cond)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#3B6486] text-white shadow-sm"
                    : "bg-[#F8FAFC] text-[#1E293B] border border-neutral-200 hover:border-[#3B6486]"
                }`}
              >
                {cond}
              </button>
            );
          })}
        </div>
      </div>

      {!hideCategory && (
        <FilterSelectGroup
          label="Category"
          value={filters.category}
          items={categoriesToShow}
          onSelect={(val) => onChange("category", val)}
        />
      )}

      <FilterSelectGroup
        label="Brand"
        value={filters.brand}
        items={options.brands}
        onSelect={(val) => onChange("brand", val)}
      />

      <FilterSelectGroup
        label="Processor"
        value={filters.processor}
        items={options.processors}
        onSelect={(val) => onChange("processor", val)}
      />

      <FilterSelectGroup
        label="RAM"
        value={filters.ram}
        items={options.ram}
        onSelect={(val) => onChange("ram", val)}
      />

      <FilterSelectGroup
        label="Storage"
        value={filters.storage}
        items={options.storage}
        onSelect={(val) => onChange("storage", val)}
      />

      <FilterSelectGroup
        label="Graphics"
        value={filters.graphics}
        items={options.graphics}
        onSelect={(val) => onChange("graphics", val)}
      />

      <FilterSelectGroup
        label="Availability"
        value={filters.availability}
        items={options.availability}
        onSelect={(val) => onChange("availability", val)}
      />
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:block w-full rounded-2xl border border-neutral-200 bg-white p-5 shadow-sm sticky top-32">
        {content}
      </aside>

      {/* Mobile Slide-Over Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Product Filters"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto flex h-full w-full max-w-xs flex-col bg-white p-5 shadow-2xl overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm font-extrabold text-[#1E293B]">
                Filters
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close filters"
                className="rounded-lg p-1.5 text-neutral-500 hover:bg-[#F8FAFC] hover:text-[#1E293B]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {content}
            <button
              type="button"
              onClick={onCloseMobile}
              className="mt-6 w-full rounded-lg bg-[#1E293B] py-3 text-sm font-bold text-white hover:bg-[#3B6486] transition-colors"
            >
              Show Results
            </button>
          </div>
        </div>
      )}
    </>
  );
}
