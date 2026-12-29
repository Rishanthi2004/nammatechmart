"use client";

import { useMemo, useState } from "react";
import {
  Plus,
  Minus,
  SlidersHorizontal,
  AlertTriangle,
  XCircle,
  History,
  X,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import type { AdminProduct, StockMovementType } from "@/lib/admin/types";

export default function AdminInventoryPage() {
  const { products, stockMovements, adjustStock } = useAdmin();

  const [filterMode, setFilterMode] = useState<
    "All" | "Low Stock" | "Out of Stock"
  >("All");
  const [modalProduct, setModalProduct] = useState<AdminProduct | null>(null);
  const [adjustType, setAdjustType] = useState<StockMovementType>("Add");
  const [adjustQty, setAdjustQty] = useState("1");
  const [adjustReason, setAdjustReason] = useState("");
  const [formError, setFormError] = useState("");

  const lowStockItems = useMemo(
    () => products.filter((p) => p.stockQuantity > 0 && p.stockQuantity <= 3),
    [products]
  );
  const outOfStockItems = useMemo(
    () => products.filter((p) => p.stockQuantity === 0),
    [products]
  );

  const visibleProducts = useMemo(() => {
    if (filterMode === "Low Stock") return lowStockItems;
    if (filterMode === "Out of Stock") return outOfStockItems;
    return products;
  }, [products, filterMode, lowStockItems, outOfStockItems]);

  const openAdjustModal = (
    product: AdminProduct,
    type: StockMovementType
  ) => {
    setModalProduct(product);
    setAdjustType(type);
    setAdjustQty(type === "Adjustment" ? String(product.stockQuantity) : "1");
    setAdjustReason("");
    setFormError("");
  };

  const handleAdjustSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!modalProduct) return;
    const parsed = parseInt(adjustQty, 10);
    if (Number.isNaN(parsed) || parsed < 0) {
      setFormError("Negative stock quantities are not allowed.");
      return;
    }

    const res = adjustStock(modalProduct.id, adjustType, parsed, adjustReason);
    if (!res.ok) {
      setFormError(res.error ?? "Invalid stock update.");
      return;
    }
    setModalProduct(null);
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
          Warehouse &amp; Stock
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
          Inventory Management
        </h1>
      </div>

      {/* Low Stock & Out of Stock Alerts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-extrabold text-[#1E293B]">
                Low-Stock Alerts ({lowStockItems.length})
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">
                Products with 1 to 3 units remaining in stock.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setFilterMode((prev) =>
                prev === "Low Stock" ? "All" : "Low Stock"
              )
            }
            className="rounded-lg bg-white border border-amber-300 px-3 py-1.5 text-xs font-bold text-[#1E293B] hover:bg-[#2563EB] hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {filterMode === "Low Stock" ? "Show All" : "Filter Low Stock"}
          </button>
        </div>

        <div className="rounded-2xl border border-red-200 bg-red-50 p-4 flex items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-extrabold text-[#1E293B]">
                Out of Stock ({outOfStockItems.length})
              </p>
              <p className="text-xs text-neutral-600 mt-0.5">
                Products currently at 0 units requiring replenishment.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() =>
              setFilterMode((prev) =>
                prev === "Out of Stock" ? "All" : "Out of Stock"
              )
            }
            className="rounded-lg bg-white border border-red-300 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-600 hover:text-white transition-colors shrink-0 cursor-pointer"
          >
            {filterMode === "Out of Stock" ? "Show All" : "Filter Out of Stock"}
          </button>
        </div>
      </div>

      {/* Stock Table */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 px-4">Product &amp; SKU</th>
                <th className="py-3.5 px-4">Location</th>
                <th className="py-3.5 px-4">Current Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4 text-right">Stock Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 text-sm">
              {visibleProducts.map((p) => (
                <tr
                  key={p.id}
                  className="hover:bg-[#F8FAFC]/70 transition-colors"
                >
                  <td className="py-3.5 px-4">
                    <p className="font-bold text-[#1E293B]">{p.name}</p>
                    <p className="font-mono text-[11px] text-neutral-400">
                      {p.sku} • {p.serialNumber}
                    </p>
                  </td>
                  <td className="py-3.5 px-4 text-xs font-medium text-neutral-600 whitespace-nowrap">
                    {p.storageLocation}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span className="text-base font-extrabold text-[#1E293B]">
                      {p.stockQuantity}
                    </span>
                    <span className="text-xs text-neutral-400 ml-1">units</span>
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    {p.stockQuantity === 0 ? (
                      <span className="rounded-md bg-red-50 px-2.5 py-1 text-[11px] font-bold text-red-600">
                        Out of Stock
                      </span>
                    ) : p.stockQuantity <= 3 ? (
                      <span className="rounded-md bg-amber-50 px-2.5 py-1 text-[11px] font-bold text-amber-800">
                        Low Stock Alert
                      </span>
                    ) : (
                      <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
                        In Stock
                      </span>
                    )}
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openAdjustModal(p, "Add")}
                        className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-bold text-emerald-700 hover:bg-emerald-600 hover:text-white transition-colors cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        <span>Add</span>
                      </button>
                      <button
                        type="button"
                        disabled={p.stockQuantity === 0}
                        onClick={() => openAdjustModal(p, "Reduce")}
                        className="inline-flex items-center gap-1 rounded-lg bg-red-50 border border-red-200 px-2.5 py-1.5 text-xs font-bold text-red-600 hover:bg-red-600 hover:text-white disabled:opacity-40 transition-colors cursor-pointer"
                      >
                        <Minus className="h-3.5 w-3.5" />
                        <span>Reduce</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => openAdjustModal(p, "Adjustment")}
                        className="inline-flex items-center gap-1 rounded-lg border border-neutral-200 bg-white px-2.5 py-1.5 text-xs font-bold text-[#1E293B] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors cursor-pointer"
                      >
                        <SlidersHorizontal className="h-3.5 w-3.5" />
                        <span>Adjust</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Movement History */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2">
          <History className="h-4 w-4 text-[#2563EB]" />
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Stock Movement History
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-neutral-200 text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-2.5 pr-4">Time</th>
                <th className="py-2.5 pr-4">Product</th>
                <th className="py-2.5 pr-4">Type</th>
                <th className="py-2.5 pr-4">Change</th>
                <th className="py-2.5 pr-4">Stock (Prev → New)</th>
                <th className="py-2.5">Reason &amp; Staff</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {stockMovements.map((mov) => (
                <tr key={mov.id}>
                  <td className="py-3 pr-4 text-xs text-neutral-500 whitespace-nowrap">
                    {mov.timestamp}
                  </td>
                  <td className="py-3 pr-4 font-bold text-[#1E293B]">
                    {mov.productName}
                  </td>
                  <td className="py-3 pr-4">
                    <span className="rounded bg-[#F8FAFC] border border-neutral-200 px-2 py-0.5 text-[11px] font-bold">
                      {mov.type}
                    </span>
                  </td>
                  <td
                    className={`py-3 pr-4 font-extrabold ${
                      mov.quantityDelta >= 0
                        ? "text-emerald-600"
                        : "text-red-600"
                    }`}
                  >
                    {mov.quantityDelta >= 0
                      ? `+${mov.quantityDelta}`
                      : mov.quantityDelta}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-neutral-600 whitespace-nowrap">
                    {mov.previousStock} → <strong>{mov.newStock}</strong>
                  </td>
                  <td className="py-3 text-xs text-neutral-600">
                    {mov.reason} •{" "}
                    <span className="font-semibold text-[#1E293B]">
                      {mov.performedBy}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stock Adjustment Modal */}
      {modalProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setModalProduct(null)}
          />
          <form
            onSubmit={handleAdjustSubmit}
            className="relative z-10 w-full max-w-md rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div>
                <h2 className="text-base font-extrabold text-[#1E293B]">
                  {adjustType === "Add"
                    ? "Add Stock"
                    : adjustType === "Reduce"
                    ? "Reduce Stock"
                    : "Stock Adjustment"}
                </h2>
                <p className="text-xs text-neutral-500 mt-0.5">
                  {modalProduct.name} (Current: {modalProduct.stockQuantity})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                className="rounded-lg p-1 text-neutral-400 hover:text-[#1E293B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                {adjustType === "Adjustment"
                  ? "New Exact Stock Quantity *"
                  : `Quantity to ${adjustType} *`}
              </label>
              <input
                type="number"
                min={0}
                required
                value={adjustQty}
                onChange={(e) => {
                  setFormError("");
                  setAdjustQty(e.target.value);
                }}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-bold text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Reason / Reference Note
              </label>
              <input
                type="text"
                value={adjustReason}
                onChange={(e) => setAdjustReason(e.target.value)}
                placeholder="e.g., Supplier restock / Customer dispatch / Physical audit"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            {formError && (
              <p className="rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs font-semibold text-red-700">
                {formError}
              </p>
            )}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalProduct(null)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-xs font-bold text-[#1E293B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#2563EB] px-5 py-2 text-xs font-bold text-white hover:bg-[#1D4ED8] cursor-pointer"
              >
                Update Stock
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
