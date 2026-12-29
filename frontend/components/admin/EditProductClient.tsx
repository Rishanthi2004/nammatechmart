"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { useAdmin } from "./AdminContext";
import { ProductForm } from "./ProductForm";

export function EditProductClient() {
  const params = useParams<{ id: string }>();
  const { products } = useAdmin();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center space-y-3">
        <h1 className="text-xl font-extrabold text-[#1E293B]">
          Product Not Found
        </h1>
        <p className="text-sm text-neutral-500">
          The requested product could not be found in local admin state.
        </p>
        <Link
          href="/admin/products"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E293B] px-4 py-2 text-xs font-bold text-white hover:bg-[#3B6486]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Products</span>
        </Link>
      </div>
    );
  }

  return <ProductForm existingProduct={product} />;
}
