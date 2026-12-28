export type ProductCategory =
  | "New Laptops"
  | "Refurbished Laptops"
  | "Second-hand Laptops"
  | "Desktop PCs"
  | "Gaming PCs"
  | "Monitors"
  | "Accessories"
  | "Computer Components";

export type ProductCondition = "New" | "Refurbished" | "Second-hand";

export type ProductAvailability =
  | "In Stock"
  | "Limited Stock"
  | "Out of Stock"
  | "Available on Order";

export interface Product {
  id: string;
  name: string;
  brand: string;
  model: string;
  category: ProductCategory;
  condition: ProductCondition;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  display?: string;
  operatingSystem?: string;
  ports?: string;
  description: string;
  images: string[];
  warranty: string;
  availability: ProductAvailability;
  sku: string;
  featured: boolean;
  bestValue?: boolean;
  createdAt: string;
}

export interface CategoryInfo {
  id: string;
  name: ProductCategory;
  shortDescription: string;
  image: string;
  href: string;
}

export type SortOption = "latest" | "name-asc" | "name-desc";

export interface ProductFilterState {
  search: string;
  category: string;
  brand: string;
  condition: string;
  processor: string;
  ram: string;
  storage: string;
  graphics: string;
  availability: string;
  sort: SortOption;
}
