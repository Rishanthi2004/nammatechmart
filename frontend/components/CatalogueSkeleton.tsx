import { ProductGrid } from "./ProductGrid";

export function CatalogueSkeleton() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      <div className="bg-white border-b border-neutral-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10 space-y-3 animate-pulse">
          <div className="h-3 w-32 rounded bg-neutral-200" />
          <div className="h-9 w-64 rounded bg-neutral-200" />
          <div className="h-4 w-96 max-w-full rounded bg-neutral-100" />
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="hidden lg:block lg:col-span-3 h-96 rounded-2xl bg-white border border-neutral-200 animate-pulse" />
          <div className="lg:col-span-9">
            <ProductGrid products={[]} isLoading columns={3} />
          </div>
        </div>
      </div>
    </div>
  );
}
