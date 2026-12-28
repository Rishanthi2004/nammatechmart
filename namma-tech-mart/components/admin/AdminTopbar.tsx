"use client";

import Link from "next/link";
import { Menu, ExternalLink, Plus } from "lucide-react";
import { useAdmin } from "./AdminContext";

interface AdminTopbarProps {
  onOpenMobileMenu: () => void;
}

export function AdminTopbar({ onOpenMobileMenu }: AdminTopbarProps) {
  const { currentAdminName, currentAdminEmail, authMode, isHydratingApi } =
    useAdmin();

  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200 bg-white/95 backdrop-blur-md">
      <div className="flex h-15 items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open admin menu"
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 text-[#252525] hover:bg-[#F8F8F8]"
          >
            <Menu className="h-5 w-5" />
          </button>

          <span className="hidden sm:inline-block text-xs font-extrabold uppercase tracking-widest text-neutral-400">
            {isHydratingApi
              ? "Syncing Data..."
              : authMode === "api"
              ? "NAMMA TECH MART Console"
              : "NAMMA TECH MART Admin"}
          </span>
        </div>

        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/admin/products/add"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#F29935] px-3.5 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#df8520] transition-colors"
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Add Product</span>
            <span className="sm:hidden">Add</span>
          </Link>

          <Link
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3 py-2 text-xs font-bold text-[#252525] hover:border-[#252525] transition-colors"
          >
            <span className="hidden sm:inline">Storefront</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#F29935]" />
          </Link>

          <div className="hidden md:flex items-center gap-2.5 pl-2 border-l border-neutral-200">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#252525] text-xs font-extrabold text-[#F29935]">
              {currentAdminName.slice(0, 2).toUpperCase()}
            </div>
            <div className="text-right leading-tight">
              <p className="text-xs font-bold text-[#252525]">
                {currentAdminName}
              </p>
              <p className="text-[10px] text-neutral-500">
                {currentAdminEmail}
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
