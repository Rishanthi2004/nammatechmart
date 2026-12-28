import { Suspense } from "react";
import { INITIAL_ADMIN_PRODUCTS } from "@/lib/admin/mockData";
import { EditProductClient } from "@/components/admin/EditProductClient";

export function generateStaticParams() {
  return INITIAL_ADMIN_PRODUCTS.map((product) => ({ id: product.id }));
}

export default function EditProductPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-neutral-200 bg-white p-10 text-center text-sm text-neutral-500">
          Loading product editor...
        </div>
      }
    >
      <EditProductClient />
    </Suspense>
  );
}
