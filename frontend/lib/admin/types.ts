export type AdminProductCondition = "New" | "Refurbished" | "Second-hand";

export type AdminProductAvailability =
  | "In Stock"
  | "Limited Stock"
  | "Out of Stock"
  | "Available on Order";

export type AdminPublishStatus = "Published" | "Draft";

export interface AdminProduct {
  id: string;
  name: string;
  sku: string;
  brand: string;
  model: string;
  category: string;
  subcategory: string;
  condition: AdminProductCondition;
  description: string;
  // Internal Pricing ONLY (never exposed on public pages)
  purchasePrice: number;
  sellingPrice: number;
  offerPrice: number;
  // Images (index 0 = main image)
  images: string[];
  // Detailed Specifications
  processor: string;
  processorGeneration: string;
  ram: string;
  storageType: string;
  storageCapacity: string;
  displaySize: string;
  graphics: string;
  operatingSystem: string;
  batteryHealth: string;
  keyboardLayout: string;
  chargerAvailability: string;
  // Inventory
  stockQuantity: number;
  availability: AdminProductAvailability;
  storageLocation: string;
  serialNumber: string;
  // Warranty
  warrantyType: string;
  warrantyDuration: string;
  warrantyProvider: string;
  warrantyDescription: string;
  // Publishing
  publishStatus: AdminPublishStatus;
  featured: boolean;
  active: boolean;
  // Analytics & Timestamps
  whatsappClicks: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminCategory {
  id: string;
  name: string;
  subcategories: string[];
  image: string;
  displayOrder: number;
  enabled: boolean;
}

export type StockMovementType = "Add" | "Reduce" | "Adjustment";

export interface StockMovement {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  type: StockMovementType;
  quantityDelta: number;
  previousStock: number;
  newStock: number;
  reason: string;
  performedBy: string;
  timestamp: string;
}

export interface AdminBanner {
  id: string;
  title: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  desktopImage: string;
  mobileImage: string;
  displayOrder: number;
  active: boolean;
}

export type AdminOfferType =
  | "Hero Offer Banner"
  | "Partner Strip Offer"
  | "Spotlight Deal";

export type AdminOfferColorTheme = "orange" | "blue" | "emerald" | "purple";

export interface AdminOffer {
  id: string;
  type: AdminOfferType;
  badgeText: string;
  title: string;
  highlightText: string;
  subtitle: string;
  validityLabel: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappMessage: string;
  image: string;
  colorTheme: AdminOfferColorTheme;
  displayOrder: number;
  active: boolean;
}

export interface WhatsAppSettingsData {
  countryCode: string;
  businessNumber: string;
  defaultMessage: string;
  productTemplate: string;
  buttonText: string;
}

export interface ContactSettingsData {
  pageTitle: string;
  pageSubtitle: string;
  supportTitle: string;
  supportDescription: string;
  email: string;
  phoneDisplay: string;
  address: string;
  workingHours: string;
  googleMapsUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  linkedinUrl: string;
  announcementText: string;
}

export type AdminRole =
  | "Super Admin"
  | "Catalog Manager"
  | "Inventory Staff"
  | "Pricing Analyst";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  active: boolean;
  lastLogin: string;
}

export interface DailyClickPoint {
  label: string;
  clicks: number;
}

export interface ToastItem {
  id: string;
  type: "success" | "error" | "info";
  message: string;
}
