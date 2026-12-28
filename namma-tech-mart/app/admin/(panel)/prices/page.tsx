"use client";

import { useMemo, useState } from "react";
import { Search, ShieldCheck, Edit3, X } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import type { AdminProduct } from "@/lib/admin/types";

export default function AdminPricesPage() {
  const { products, updateProduct } = useAdmin();
  const [search, setSearch] = useState("");
  const [editing, setEditing] = useState<AdminProduct | null>(null);

  const [purchasePrice, setPurchasePrice] = useState("");
  const [sellingPrice, setSellingPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) =>
      `${p.name} ${p.sku} ${p.brand}`.toLowerCase().includes(q)
    );
  }, [products, search]);

  const openEdit = (product: AdminProduct) => {
    setEditing(product);
    setPurchasePrice(String(product.purchasePrice));
    setSellingPrice(String(product.sellingPrice));
    setOfferPrice(String(product.offerPrice));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const pPrice = Math.max(0, Number(purchasePrice) || 0);
    const sPrice = Math.max(0, Number(sellingPrice) || 0);
    const oPrice = Math.max(0, Number(offerPrice) || sPrice);
    updateProduct(editing.id, {
      purchasePrice: pPrice,
      sellingPrice: sPrice,
      offerPrice: oPrice,
    });
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F29935]">
            Internal Only
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252525]">
            Price Management
          </h1>
        </div>
        <div className="inline-flex items-center gap-2 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2 text-xs font-bold text-amber-900">
          <ShieldCheck className="h-4 w-4 text-[#F29935]" />
          <span>Strictly Internal — Never Displayed on Public Website</span>
        </div>
      </div>

      {/* Search */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products by name or SKU..."
            className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] pl-10 pr-3 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Internal Pricing Table */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F8F8F8] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 px-4">Product Name</th>
                <th className="py-3.5 px-4">Purchase Price</th>
                <th className="py-3.5 px-4">Selling Price</th>
                <th className="py-3.5 px-4">Offer Price</th>
                <th className="py-3.5 px-4">Internal Margin</th>
                <th className="py-3.5 px-4 text-right">Edit</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {filtered.map((p) => {
                const effective = p.offerPrice > 0 ? p.offerPrice : p.sellingPrice;
                const margin = effective - p.purchasePrice;
                const pct =
                  effective > 0 ? Math.round((margin / effective) * 100) : 0;

                return (
                  <tr
                    key={p.id}
                    className="hover:bg-[#F8F8F8]/70 transition-colors"
                  >
                    <td className="py-3.5 px-4">
                      <p className="font-bold text-[#252525]">{p.name}</p>
                      <p className="font-mono text-[11px] text-neutral-400">
                        {p.sku}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-neutral-600 whitespace-nowrap">
                      ₹{p.purchasePrice.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 font-bold text-[#252525] whitespace-nowrap">
                      ₹{p.sellingPrice.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 font-extrabold text-[#F29935] whitespace-nowrap">
                      ₹{p.offerPrice.toLocaleString("en-IN")}
                    </td>
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-md px-2.5 py-1 text-xs font-extrabold ${
                          margin >= 0
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-red-50 text-red-600"
                        }`}
                      >
                        ₹{margin.toLocaleString("en-IN")} ({pct}%)
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        type="button"
                        onClick={() => openEdit(p)}
                        aria-label={`Edit prices for ${p.name}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold text-[#252525] hover:border-[#F29935] hover:text-[#F29935] cursor-pointer"
                      >
                        <Edit3 className="h-3.5 w-3.5" />
                        <span>Update</span>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Update Pricing Modal */}
      {editing && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setEditing(null)}
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-[#252525]">
                  Update Internal Pricing
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {editing.name}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-lg p-1 text-neutral-400 hover:text-[#252525] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Purchase Price (₹)
              </label>
              <input
                type="number"
                min={0}
                required
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm font-bold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Selling Price (₹)
              </label>
              <input
                type="number"
                min={0}
                required
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm font-bold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Offer Price (₹)
              </label>
              <input
                type="number"
                min={0}
                required
                value={offerPrice}
                onChange={(e) => setOfferPrice(e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm font-bold text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setEditing(null)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-xs font-bold text-[#252525] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#F29935] px-5 py-2 text-xs font-bold text-white hover:bg-[#df8520] cursor-pointer"
              >
                Save Pricing
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
