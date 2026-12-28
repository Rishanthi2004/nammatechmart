"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Package,
  CheckCircle2,
  AlertTriangle,
  FileEdit,
  Star,
  FolderTree,
  MessageCircle,
  Clock,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";

export default function AdminDashboardPage() {
  const { products, categories, analyticsSeries } = useAdmin();
  const [recentTab, setRecentTab] = useState<"updated" | "added">("updated");

  const totalProducts = products.length;
  const availableProducts = products.filter(
    (p) => p.availability === "In Stock" || p.availability === "Limited Stock"
  ).length;
  const outOfStockProducts = products.filter(
    (p) => p.availability === "Out of Stock" || p.stockQuantity === 0
  ).length;
  const draftProducts = products.filter(
    (p) => p.publishStatus === "Draft"
  ).length;
  const featuredProducts = products.filter((p) => p.featured).length;
  const totalCategories = categories.length;
  const totalWhatsAppClicks = products.reduce(
    (sum, p) => sum + p.whatsappClicks,
    0
  );

  const inStockCount = products.filter(
    (p) => p.availability === "In Stock"
  ).length;
  const limitedCount = products.filter(
    (p) => p.availability === "Limited Stock"
  ).length;
  const orderCount = products.filter(
    (p) => p.availability === "Available on Order"
  ).length;

  const recentlyUpdated = [...products]
    .sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
    )
    .slice(0, 5);

  const recentlyAdded = [...products]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    )
    .slice(0, 5);

  const activeRecentList =
    recentTab === "updated" ? recentlyUpdated : recentlyAdded;

  const maxDailyClicks = Math.max(
    ...analyticsSeries.daily.map((d) => d.clicks),
    1
  );
  const sevenDayTotal = analyticsSeries.daily.reduce(
    (sum, d) => sum + d.clicks,
    0
  );

  const statCards = [
    {
      label: "Total Products",
      value: totalProducts,
      icon: Package,
      accent: "bg-[#252525] text-white",
      href: "/admin/products",
    },
    {
      label: "Available",
      value: availableProducts,
      icon: CheckCircle2,
      accent: "bg-emerald-50 text-emerald-700",
      href: "/admin/inventory",
    },
    {
      label: "Out of Stock",
      value: outOfStockProducts,
      icon: AlertTriangle,
      accent: "bg-red-50 text-red-600",
      href: "/admin/inventory",
    },
    {
      label: "Drafts",
      value: draftProducts,
      icon: FileEdit,
      accent: "bg-neutral-100 text-neutral-700",
      href: "/admin/products",
    },
    {
      label: "Featured",
      value: featuredProducts,
      icon: Star,
      accent: "bg-[#F29935]/15 text-[#F29935]",
      href: "/admin/products",
    },
    {
      label: "Categories",
      value: totalCategories,
      icon: FolderTree,
      accent: "bg-blue-50 text-blue-700",
      href: "/admin/categories",
    },
    {
      label: "WhatsApp Clicks",
      value: totalWhatsAppClicks,
      icon: MessageCircle,
      accent: "bg-[#F29935] text-white",
      href: "/admin/analytics",
    },
  ];

  const availabilityBars = [
    { label: "In Stock", count: inStockCount, color: "bg-emerald-500" },
    { label: "Limited Stock", count: limitedCount, color: "bg-[#F29935]" },
    { label: "Out of Stock", count: outOfStockProducts, color: "bg-red-500" },
    { label: "On Order", count: orderCount, color: "bg-neutral-500" },
  ];

  return (
    <div className="space-y-5">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252525]">
            Admin Dashboard
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            NAMMA TECH MART catalogue, stock &amp; WhatsApp enquiry overview
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/products"
            className="rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#252525] hover:border-[#252525] transition-colors"
          >
            All Products
          </Link>
          <Link
            href="/admin/products/add"
            className="rounded-xl bg-[#F29935] px-4 py-2 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#df8520] transition-colors"
          >
            + Add Product
          </Link>
        </div>
      </div>

      {/* Row 1: 7 Comfortable KPI Cards */}
      <div className="admin-kpi-grid">
        {statCards.map((card) => {
          const Icon = card.icon;
          return (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-2xl border border-neutral-200 bg-white px-4 py-4 shadow-xs hover:border-[#F29935] hover:shadow-sm transition-all flex flex-col justify-between"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl shrink-0 ${card.accent}`}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <p className="text-2xl font-extrabold text-[#252525] leading-none tabular-nums">
                  {card.value}
                </p>
              </div>
              <p className="mt-3 text-xs font-bold text-neutral-600 whitespace-nowrap truncate group-hover:text-[#F29935] transition-colors">
                {card.label}
              </p>
            </Link>
          );
        })}
      </div>

      {/* Row 2: Wide Analytics Chart + Availability Overview */}
      <div className="admin-main-split">
        {/* Left: Spacious WhatsApp Clicks Chart */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-neutral-100">
            <div className="flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-[#F29935]" />
              <h2 className="text-base font-extrabold text-[#252525]">
                WhatsApp Enquiry Clicks (Last 7 Days)
              </h2>
              <span className="rounded-full bg-[#F29935]/15 px-2.5 py-0.5 text-xs font-extrabold text-[#F29935]">
                {sevenDayTotal} clicks
              </span>
            </div>
            <Link
              href="/admin/analytics"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#F29935] hover:underline"
            >
              <span>Full Analytics</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="flex items-end justify-between gap-3 pt-6 pb-2">
            {analyticsSeries.daily.map((point) => {
              const barPx = Math.max(
                18,
                Math.round((point.clicks / maxDailyClicks) * 165)
              );
              return (
                <div
                  key={point.label}
                  className="flex-1 flex flex-col items-center gap-2 group"
                >
                  <span className="text-xs sm:text-sm font-extrabold text-[#252525] tabular-nums group-hover:text-[#F29935]">
                    {point.clicks}
                  </span>
                  <div className="w-full max-w-[44px] h-[170px] flex items-end justify-center rounded-t-lg bg-neutral-100">
                    <div
                      style={{ height: `${barPx}px` }}
                      className="w-full rounded-t-lg bg-[#252525] group-hover:bg-[#F29935] transition-colors"
                    />
                  </div>
                  <span className="text-xs font-semibold text-neutral-500 whitespace-nowrap">
                    {point.label}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3 pt-3 border-t border-neutral-100 text-xs text-neutral-500">
            Tracks outbound WhatsApp CTA button clicks only (not confirmed
            messages or sales).
          </p>
        </div>

        {/* Right: Availability Overview */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-neutral-100">
              <h2 className="text-base font-extrabold text-[#252525]">
                Availability Overview
              </h2>
              <Link
                href="/admin/inventory"
                className="text-xs font-bold text-[#F29935] hover:underline"
              >
                Manage Stock &rarr;
              </Link>
            </div>

            <div className="space-y-4 pt-5">
              {availabilityBars.map((bar) => {
                const pct =
                  totalProducts > 0
                    ? Math.round((bar.count / totalProducts) * 100)
                    : 0;
                return (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs sm:text-sm font-semibold">
                      <span className="text-[#252525]">{bar.label}</span>
                      <span className="text-neutral-500 tabular-nums">
                        {bar.count} SKUs ({pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                      <div
                        style={{ width: `${pct}%` }}
                        className={`h-full rounded-full ${bar.color}`}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[#F8F8F8] border border-neutral-200/80 px-4 py-3 text-xs sm:text-sm text-neutral-600 flex items-center justify-between">
            <span>
              Total Stock:{" "}
              <strong className="text-[#252525]">
                {products.reduce((s, p) => s + p.stockQuantity, 0)} units
              </strong>
            </span>
            <Link
              href="/admin/prices"
              className="font-bold text-[#F29935] hover:underline"
            >
              Price Sheet &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Row 3: Full-Width Clean Recent Products Table */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 sm:px-6 py-4 border-b border-neutral-100">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#F29935]" />
            <h2 className="text-base font-extrabold text-[#252525]">
              Recent Products
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <div className="inline-flex rounded-xl border border-neutral-200 bg-[#F8F8F8] p-1 text-xs font-bold">
              <button
                type="button"
                onClick={() => setRecentTab("updated")}
                className={`rounded-lg px-3.5 py-1.5 transition-colors cursor-pointer ${
                  recentTab === "updated"
                    ? "bg-[#F29935] text-white shadow-xs"
                    : "text-neutral-600 hover:text-[#252525]"
                }`}
              >
                Recent Updates
              </button>
              <button
                type="button"
                onClick={() => setRecentTab("added")}
                className={`rounded-lg px-3.5 py-1.5 transition-colors cursor-pointer ${
                  recentTab === "added"
                    ? "bg-[#F29935] text-white shadow-xs"
                    : "text-neutral-600 hover:text-[#252525]"
                }`}
              >
                Recently Added
              </button>
            </div>
            <Link
              href="/admin/products"
              className="hidden sm:inline text-xs font-bold text-[#F29935] hover:underline"
            >
              View All &rarr;
            </Link>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F8F8F8] text-xs font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-3.5 px-5">Product</th>
                <th className="py-3.5 px-4">Category</th>
                <th className="py-3.5 px-4">Condition</th>
                <th className="py-3.5 px-4">Stock</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {activeRecentList.map((p) => (
                <tr key={p.id} className="hover:bg-[#F8F8F8]/70">
                  <td className="py-3.5 px-5">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-lg overflow-hidden bg-[#F8F8F8] border border-neutral-200 shrink-0">
                        <Image
                          src={p.images[0] || "/images/prod-dell-latitude.jpg"}
                          alt={p.name}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#252525] truncate max-w-[280px]">
                          {p.name}
                        </p>
                        <p className="font-mono text-xs text-neutral-400">
                          {p.sku}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 px-4 text-xs sm:text-sm font-semibold text-neutral-600 whitespace-nowrap">
                    {p.category}
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-bold ${
                        p.condition === "New"
                          ? "bg-[#252525] text-white"
                          : p.condition === "Refurbished"
                          ? "bg-[#F29935] text-white"
                          : "bg-neutral-600 text-white"
                      }`}
                    >
                      {p.condition}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 text-sm font-bold text-[#252525] whitespace-nowrap">
                    {p.stockQuantity} units
                  </td>
                  <td className="py-3.5 px-4 whitespace-nowrap">
                    <span
                      className={`inline-flex rounded-md px-2.5 py-0.5 text-xs font-bold ${
                        p.publishStatus === "Published"
                          ? "bg-emerald-50 text-emerald-700"
                          : "bg-neutral-100 text-neutral-600"
                      }`}
                    >
                      {p.publishStatus}
                    </span>
                  </td>
                  <td className="py-3.5 px-5 text-right whitespace-nowrap">
                    <Link
                      href={`/admin/products/edit/${p.id}`}
                      className="inline-flex rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-bold text-[#252525] hover:border-[#F29935] hover:text-[#F29935] transition-colors"
                    >
                      Edit
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
