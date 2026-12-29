"use client";

import { useMemo, useState } from "react";
import { Info, MousePointerClick, TrendingUp, Award } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";

export default function AdminAnalyticsPage() {
  const { products, analyticsSeries } = useAdmin();
  const [period, setPeriod] = useState<"daily" | "monthly">("daily");

  const totalClicks = useMemo(
    () => products.reduce((sum, p) => sum + p.whatsappClicks, 0),
    [products]
  );

  const mostEnquired = useMemo(
    () =>
      [...products]
        .sort((a, b) => b.whatsappClicks - a.whatsappClicks)
        .slice(0, 8),
    [products]
  );

  const categoryBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const p of products) {
      map.set(p.category, (map.get(p.category) ?? 0) + p.whatsappClicks);
    }
    return Array.from(map.entries())
      .map(([category, clicks]) => ({ category, clicks }))
      .sort((a, b) => b.clicks - a.clicks);
  }, [products]);

  const activeSeries =
    period === "daily" ? analyticsSeries.daily : analyticsSeries.monthly;
  const maxSeriesClicks = Math.max(...activeSeries.map((s) => s.clicks), 1);

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
          Insights
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
          WhatsApp Enquiry Analytics
        </h1>
      </div>

      {/* Explicit Clarity Disclaimer */}
      <div className="rounded-2xl border border-[#2563EB]/40 bg-[#2563EB]/10 p-4 flex items-start gap-3">
        <Info className="h-5 w-5 text-[#2563EB] shrink-0 mt-0.5" />
        <p className="text-xs sm:text-sm font-semibold text-[#1E293B] leading-relaxed">
          Note: These analytics measure{" "}
          <strong>WhatsApp CTA button clicks only</strong> (outbound click
          intent), not confirmed WhatsApp chats sent or completed sales.
        </p>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Total WhatsApp Button Clicks
            </span>
            <MousePointerClick className="h-5 w-5 text-[#2563EB]" />
          </div>
          <p className="mt-2 text-3xl font-extrabold text-[#1E293B]">
            {totalClicks}
          </p>
          <p className="text-xs text-neutral-500 mt-1">
            Across all catalog product buttons
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Top Enquired Product
            </span>
            <Award className="h-5 w-5 text-[#2563EB]" />
          </div>
          <p className="mt-2 text-base font-extrabold text-[#1E293B] line-clamp-1">
            {mostEnquired[0]?.name ?? "N/A"}
          </p>
          <p className="text-xs font-semibold text-[#2563EB] mt-1">
            {mostEnquired[0]?.whatsappClicks ?? 0} button clicks
          </p>
        </div>

        <div className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-neutral-500">
              Top Category by Clicks
            </span>
            <TrendingUp className="h-5 w-5 text-[#2563EB]" />
          </div>
          <p className="mt-2 text-base font-extrabold text-[#1E293B]">
            {categoryBreakdown[0]?.category ?? "N/A"}
          </p>
          <p className="text-xs font-semibold text-neutral-600 mt-1">
            {categoryBreakdown[0]?.clicks ?? 0} button clicks
          </p>
        </div>
      </div>

      {/* Daily / Monthly Chart + Category Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <h2 className="text-base font-extrabold text-[#1E293B]">
              {period === "daily"
                ? "Daily WhatsApp Button Clicks"
                : "Monthly WhatsApp Button Clicks"}
            </h2>
            <div className="inline-flex rounded-xl border border-neutral-200 bg-[#F8FAFC] p-1">
              <button
                type="button"
                onClick={() => setPeriod("daily")}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  period === "daily"
                    ? "bg-[#2563EB] text-white"
                    : "text-neutral-600 hover:text-[#1E293B]"
                }`}
              >
                Daily
              </button>
              <button
                type="button"
                onClick={() => setPeriod("monthly")}
                className={`rounded-lg px-3 py-1 text-xs font-bold transition-colors cursor-pointer ${
                  period === "monthly"
                    ? "bg-[#2563EB] text-white"
                    : "text-neutral-600 hover:text-[#1E293B]"
                }`}
              >
                Monthly
              </button>
            </div>
          </div>

          <div className="flex items-end justify-between gap-3 pt-4 border-t border-neutral-100">
            {activeSeries.map((item) => {
              const barPx = Math.max(
                18,
                Math.round((item.clicks / maxSeriesClicks) * 168)
              );
              return (
                <div
                  key={item.label}
                  className="flex-1 min-w-0 flex flex-col items-center gap-2 group"
                >
                  <span className="text-xs font-bold text-[#1E293B] tabular-nums group-hover:text-[#2563EB]">
                    {item.clicks}
                  </span>
                  <div className="w-full max-w-[44px] h-[176px] flex items-end justify-center rounded-t-lg bg-neutral-100/70">
                    <div
                      style={{ height: `${barPx}px` }}
                      className="w-full rounded-t-lg bg-[#1E293B] group-hover:bg-[#2563EB] transition-colors"
                    />
                  </div>
                  <span className="text-xs font-semibold text-neutral-500">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Category-wise Clicks */}
        <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Category-Wise Button Clicks
          </h2>
          <div className="space-y-3.5">
            {categoryBreakdown.map((item) => {
              const pct =
                totalClicks > 0
                  ? Math.round((item.clicks / totalClicks) * 100)
                  : 0;
              return (
                <div key={item.category} className="space-y-1">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-[#1E293B]">{item.category}</span>
                    <span className="text-neutral-500">
                      {item.clicks} clicks ({pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-neutral-100 overflow-hidden">
                    <div
                      style={{ width: `${pct}%` }}
                      className="h-full rounded-full bg-[#2563EB]"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Product-wise Clicks & Most Enquired Ranking */}
      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        <div className="p-5 border-b border-neutral-100">
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Product-Wise WhatsApp Button Clicks (Most Enquired)
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-neutral-200 bg-[#F8FAFC] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                <th className="py-3 px-4">Rank</th>
                <th className="py-3 px-4">Product Name</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Condition</th>
                <th className="py-3 px-4 text-right">Button Clicks</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {mostEnquired.map((p, idx) => (
                <tr key={p.id} className="hover:bg-[#F8FAFC]/70">
                  <td className="py-3 px-4 font-mono text-xs font-bold text-[#2563EB]">
                    #{idx + 1}
                  </td>
                  <td className="py-3 px-4 font-bold text-[#1E293B]">
                    {p.name}
                  </td>
                  <td className="py-3 px-4 text-xs text-neutral-600">
                    {p.category}
                  </td>
                  <td className="py-3 px-4 text-xs font-semibold text-neutral-600">
                    {p.condition}
                  </td>
                  <td className="py-3 px-4 text-right font-extrabold text-[#1E293B]">
                    {p.whatsappClicks}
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
