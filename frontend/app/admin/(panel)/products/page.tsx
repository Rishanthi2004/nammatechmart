"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  Plus,
  Edit3,
  Copy,
  Trash2,
  Star,
  Globe,
  FileEdit,
  PackageX,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import type { AdminProduct } from "@/lib/admin/types";

export default function AdminProductsPage() {
  const {
    products,
    categories,
    deleteProduct,
    duplicateProduct,
    togglePublish,
    toggleFeatured,
  } = useAdmin();

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [conditionFilter, setConditionFilter] = useState("All");
  const [availabilityFilter, setAvailabilityFilter] = useState("All");
  const [deleteTarget, setDeleteTarget] = useState<AdminProduct | null>(null);

  const filteredProducts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return products.filter((p) => {
      if (q) {
        const hay = `${p.name} ${p.sku} ${p.brand} ${p.model}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (categoryFilter !== "All" && p.category !== categoryFilter) {
        return false;
      }
      if (conditionFilter !== "All" && p.condition !== conditionFilter) {
        return false;
      }
      if (
        availabilityFilter !== "All" &&
        p.availability !== availabilityFilter
      ) {
        return false;
      }
      return true;
    });
  }, [products, search, categoryFilter, conditionFilter, availabilityFilter]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F29935]">
            Catalogue
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252525]">
            Product Management
          </h1>
        </div>
        <Link
          href="/admin/products/add"
          className="inline-flex items-center gap-2 rounded-xl bg-[#F29935] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#df8520] transition-colors self-start sm:self-auto"
        >
          <Plus className="h-4 w-4" />
          <span>Add Product</span>
        </Link>
      </div>

      {/* Search & Filters Bar */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <div className="lg:col-span-2 relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by product name, SKU, brand, model..."
            className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] pl-10 pr-3 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          aria-label="Filter by category"
          className="h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3 text-xs sm:text-sm font-semibold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
        >
          <option value="All">All Categories</option>
          {categories.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          value={conditionFilter}
          onChange={(e) => setConditionFilter(e.target.value)}
          aria-label="Filter by condition"
          className="h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3 text-xs sm:text-sm font-semibold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
        >
          <option value="All">All Conditions</option>
          <option value="New">New</option>
          <option value="Refurbished">Refurbished</option>
          <option value="Second-hand">Second-hand</option>
        </select>

        <select
          value={availabilityFilter}
          onChange={(e) => setAvailabilityFilter(e.target.value)}
          aria-label="Filter by availability"
          className="h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3 text-xs sm:text-sm font-semibold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
        >
          <option value="All">All Availability</option>
          <option value="In Stock">In Stock</option>
          <option value="Limited Stock">Limited Stock</option>
          <option value="Out of Stock">Out of Stock</option>
          <option value="Available on Order">Available on Order</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        {filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-14 px-6 text-center">
            <PackageX className="h-10 w-10 text-[#F29935] mb-3" />
            <h2 className="text-base font-bold text-[#252525]">
              No Products Match Your Filters
            </h2>
            <p className="text-xs text-neutral-500 mt-1">
              Clear your search or filters to view all catalog items.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategoryFilter("All");
                setConditionFilter("All");
                setAvailabilityFilter("All");
              }}
              className="mt-4 rounded-xl bg-[#252525] px-4 py-2 text-xs font-bold text-white hover:bg-[#F29935] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-[#F8F8F8] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-4">Product</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Condition</th>
                  <th className="py-3.5 px-4">Stock &amp; Status</th>
                  <th className="py-3.5 px-4">Publish</th>
                  <th className="py-3.5 px-4 text-center">Featured</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-[#F8F8F8]/70 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3 min-w-[230px]">
                        <div className="relative h-11 w-11 rounded-lg overflow-hidden bg-[#F8F8F8] border border-neutral-200 shrink-0">
                          <Image
                            src={
                              product.images[0] ||
                              "/images/prod-dell-latitude.jpg"
                            }
                            alt={product.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="font-bold text-[#252525] truncate max-w-[240px]">
                            {product.name}
                          </p>
                          <p className="font-mono text-[11px] text-neutral-400">
                            {product.sku} • {product.brand}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 text-xs font-semibold text-neutral-600 whitespace-nowrap">
                      {product.category}
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${
                          product.condition === "New"
                            ? "bg-[#252525] text-white"
                            : product.condition === "Refurbished"
                            ? "bg-[#F29935] text-white"
                            : "bg-neutral-600 text-white"
                        }`}
                      >
                        {product.condition}
                      </span>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="space-y-0.5">
                        <span
                          className={`inline-flex rounded-md px-2 py-0.5 text-[11px] font-bold ${
                            product.availability === "In Stock"
                              ? "bg-emerald-50 text-emerald-700"
                              : product.availability === "Limited Stock"
                              ? "bg-amber-50 text-amber-800"
                              : product.availability === "Out of Stock"
                              ? "bg-red-50 text-red-600"
                              : "bg-neutral-100 text-neutral-700"
                          }`}
                        >
                          {product.availability}
                        </span>
                        <p className="text-[11px] text-neutral-500">
                          Qty: <strong>{product.stockQuantity}</strong>
                        </p>
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => togglePublish(product.id)}
                        className={`inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                          product.publishStatus === "Published"
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                        }`}
                      >
                        {product.publishStatus === "Published" ? (
                          <Globe className="h-3 w-3" />
                        ) : (
                          <FileEdit className="h-3 w-3" />
                        )}
                        <span>{product.publishStatus}</span>
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => toggleFeatured(product.id)}
                        aria-label={
                          product.featured
                            ? "Remove from featured"
                            : "Mark as featured"
                        }
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg hover:bg-neutral-100 transition-colors cursor-pointer"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            product.featured
                              ? "fill-[#F29935] text-[#F29935]"
                              : "text-neutral-300 hover:text-[#F29935]"
                          }`}
                        />
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <Link
                          href={`/admin/products/edit/${product.id}`}
                          aria-label={`Edit ${product.name}`}
                          className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700 hover:border-[#F29935] hover:text-[#F29935] transition-colors"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => duplicateProduct(product.id)}
                          aria-label={`Duplicate ${product.name}`}
                          title="Duplicate product"
                          className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700 hover:border-[#252525] hover:text-[#252525] transition-colors cursor-pointer"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(product)}
                          aria-label={`Delete ${product.name}`}
                          className="rounded-lg border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50 transition-colors cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Product?"
        description={`Are you sure you want to remove "${
          deleteTarget?.name ?? ""
        }" (${deleteTarget?.sku ?? ""}) from the demo catalog?`}
        confirmLabel="Delete Product"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteProduct(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
