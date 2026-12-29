import type { Product } from "@/lib/types";

interface ProductSpecificationsProps {
  product: Product;
}

export function ProductSpecifications({ product }: ProductSpecificationsProps) {
  const rows: { label: string; value?: string }[] = [
    { label: "Brand", value: product.brand },
    { label: "Model", value: product.model },
    { label: "Product ID / SKU", value: product.sku },
    { label: "Category", value: product.category },
    { label: "Condition", value: product.condition },
    { label: "Processor", value: product.processor },
    { label: "Memory (RAM)", value: product.ram },
    { label: "Storage", value: product.storage },
    { label: "Graphics", value: product.graphics },
    { label: "Display / Form Factor", value: product.display },
    { label: "Operating System", value: product.operatingSystem },
    { label: "Ports & Connectivity", value: product.ports },
    { label: "Warranty Coverage", value: product.warranty },
    { label: "Availability", value: product.availability },
  ].filter((row) => Boolean(row.value && row.value !== "N/A"));

  return (
    <div className="overflow-hidden rounded-2xl border border-[#DCE6F2] bg-white shadow-xs">
      <div className="bg-[#E8F1FF] border-b border-[#DCE6F2] px-5 py-3.5 text-sm font-bold text-[#1E293B] flex items-center justify-between">
        <span>Technical Specifications</span>
        <span className="font-mono text-xs font-semibold text-[#3478DB]">
          {product.sku}
        </span>
      </div>
      <dl className="divide-y divide-[#E2E8F0]">
        {rows.map((row, idx) => (
          <div
            key={row.label}
            className={`grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-5 py-3.5 text-sm ${
              idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"
            }`}
          >
            <dt className="sm:col-span-4 font-semibold text-slate-600">
              {row.label}
            </dt>
            <dd className="sm:col-span-8 font-semibold text-[#1E293B]">
              {row.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
