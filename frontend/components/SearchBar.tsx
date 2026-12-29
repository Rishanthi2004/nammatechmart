"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Search, X } from "lucide-react";

interface SearchBarProps {
  initialValue?: string;
  value?: string;
  placeholder?: string;
  onSearchChange?: (value: string) => void;
  navigateOnSubmit?: boolean;
  className?: string;
}

export function SearchBar({
  initialValue = "",
  value,
  placeholder = "Search laptops, desktops, models, RAM, SSD...",
  onSearchChange,
  navigateOnSubmit = true,
  className = "",
}: SearchBarProps) {
  const [internalQuery, setInternalQuery] = useState(initialValue);
  const router = useRouter();

  const isControlled = value !== undefined;
  const query = isControlled ? value : internalQuery;

  const updateQuery = (next: string) => {
    if (!isControlled) {
      setInternalQuery(next);
    }
    if (onSearchChange) {
      onSearchChange(next);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (onSearchChange) {
      onSearchChange(trimmed);
    }
    if (navigateOnSubmit) {
      const target = trimmed
        ? `/products?search=${encodeURIComponent(trimmed)}`
        : "/products";
      router.push(target);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      className={`relative flex items-center w-full ${className}`}
    >
      <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-neutral-400" />
      <input
        type="search"
        value={query}
        onChange={(e) => updateQuery(e.target.value)}
        placeholder={placeholder}
        aria-label="Search products"
        className="w-full h-10 rounded-lg border border-neutral-200 bg-[#F8FAFC] pl-10 pr-20 text-sm text-[#1E293B] placeholder:text-neutral-400 transition-colors focus:border-[#3B6486] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3B6486]/20"
      />
      {query && (
        <button
          type="button"
          onClick={() => updateQuery("")}
          aria-label="Clear search"
          className="absolute right-14 p-1 text-neutral-400 hover:text-[#1E293B] transition-colors"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
      <button
        type="submit"
        className="absolute right-1.5 h-7 px-3 rounded-md bg-[#3B6486] text-white text-xs font-semibold hover:bg-[#2D4F6C] transition-colors cursor-pointer"
      >
        Search
      </button>
    </form>
  );
}
