"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Trash2,
  Upload,
  Plus,
  Star,
  CheckCircle2,
  Info,
} from "lucide-react";
import { useAdmin } from "./AdminContext";
import type {
  AdminProduct,
  AdminProductAvailability,
  AdminProductCondition,
  AdminPublishStatus,
} from "@/lib/admin/types";

interface ProductFormProps {
  existingProduct?: AdminProduct;
}

const PRESET_IMAGES = [
  { label: "Dell Latitude", url: "/images/prod-dell-latitude.jpg" },
  { label: "HP EliteBook", url: "/images/prod-hp-elitebook.jpg" },
  { label: "ThinkPad", url: "/images/prod-lenovo-thinkpad.jpg" },
  { label: "ASUS Ultrabook", url: "/images/prod-asus-laptop.jpg" },
  { label: "Desktop PC", url: "/images/prod-desktop-pc.jpg" },
  { label: "Gaming PC", url: "/images/prod-gaming-pc.jpg" },
  { label: "Monitor", url: "/images/prod-monitor.jpg" },
  { label: "Keyboard & Mouse", url: "/images/prod-keyboard-mouse.jpg" },
  { label: "SSD & RAM", url: "/images/prod-ssd-ram.jpg" },
];

type SpecFieldKey =
  | "processor"
  | "processorGeneration"
  | "ram"
  | "storageType"
  | "storageCapacity"
  | "displaySize"
  | "graphics"
  | "operatingSystem"
  | "batteryHealth"
  | "keyboardLayout"
  | "chargerAvailability";

function getRelevantSpecFields(category: string): SpecFieldKey[] {
  const lower = category.toLowerCase();
  if (lower.includes("laptop")) {
    return [
      "processor",
      "processorGeneration",
      "ram",
      "storageType",
      "storageCapacity",
      "displaySize",
      "graphics",
      "operatingSystem",
      "batteryHealth",
      "keyboardLayout",
      "chargerAvailability",
    ];
  }
  if (lower.includes("desktop") || lower.includes("gaming")) {
    return [
      "processor",
      "processorGeneration",
      "ram",
      "storageType",
      "storageCapacity",
      "displaySize",
      "graphics",
      "operatingSystem",
      "chargerAvailability",
    ];
  }
  if (lower.includes("monitor")) {
    return ["displaySize", "graphics", "chargerAvailability"];
  }
  if (lower.includes("accessor")) {
    return [
      "displaySize",
      "graphics",
      "operatingSystem",
      "batteryHealth",
      "keyboardLayout",
      "chargerAvailability",
    ];
  }
  if (lower.includes("component")) {
    return [
      "processor",
      "processorGeneration",
      "ram",
      "storageType",
      "storageCapacity",
      "operatingSystem",
    ];
  }
  return [
    "processor",
    "processorGeneration",
    "ram",
    "storageType",
    "storageCapacity",
    "displaySize",
    "graphics",
    "operatingSystem",
    "batteryHealth",
    "keyboardLayout",
    "chargerAvailability",
  ];
}

const SPEC_FIELD_META: Record<
  SpecFieldKey,
  { label: string; placeholder: string }
> = {
  processor: {
    label: "Processor",
    placeholder: "e.g., Intel Core i5-1235U / AMD Ryzen 5 7600",
  },
  processorGeneration: {
    label: "Processor Generation",
    placeholder: "e.g., 12th Gen / Ryzen 7000 Series",
  },
  ram: {
    label: "RAM",
    placeholder: "e.g., 16GB DDR4 / 32GB DDR5",
  },
  storageType: {
    label: "Storage Type",
    placeholder: "e.g., NVMe M.2 PCIe 4.0 SSD",
  },
  storageCapacity: {
    label: "Storage Capacity",
    placeholder: "e.g., 512GB / 1TB",
  },
  displaySize: {
    label: "Display Size / Form Factor",
    placeholder: 'e.g., 14" FHD IPS / 27" QHD',
  },
  graphics: {
    label: "Graphics / Connectivity",
    placeholder: "e.g., Intel Iris Xe / NVIDIA RTX 4060 8GB",
  },
  operatingSystem: {
    label: "Operating System",
    placeholder: "e.g., Windows 11 Pro",
  },
  batteryHealth: {
    label: "Battery Health",
    placeholder: "e.g., 88% Original Capacity / 100% Brand New",
  },
  keyboardLayout: {
    label: "Keyboard Layout",
    placeholder: "e.g., US Backlit Chiclet",
  },
  chargerAvailability: {
    label: "Charger / Power Supply",
    placeholder: "e.g., Original 65W USB-C Included",
  },
};

export function ProductForm({ existingProduct }: ProductFormProps) {
  const router = useRouter();
  const { categories, addProduct, updateProduct, uploadImageFile, pushToast } =
    useAdmin();

  const initialCategory =
    existingProduct?.category ?? categories[0]?.name ?? "Refurbished Laptops";

  const [name, setName] = useState(existingProduct?.name ?? "");
  const [sku, setSku] = useState(existingProduct?.sku ?? "");
  const [brand, setBrand] = useState(existingProduct?.brand ?? "");
  const [model, setModel] = useState(existingProduct?.model ?? "");
  const [category, setCategory] = useState(initialCategory);
  const [subcategory, setSubcategory] = useState(
    existingProduct?.subcategory ?? ""
  );
  const [condition, setCondition] = useState<AdminProductCondition>(
    existingProduct?.condition ?? "Refurbished"
  );
  const [description, setDescription] = useState(
    existingProduct?.description ?? ""
  );

  // Internal Pricing
  const [purchasePrice, setPurchasePrice] = useState(
    existingProduct ? String(existingProduct.purchasePrice) : ""
  );
  const [sellingPrice, setSellingPrice] = useState(
    existingProduct ? String(existingProduct.sellingPrice) : ""
  );
  const [offerPrice, setOfferPrice] = useState(
    existingProduct ? String(existingProduct.offerPrice) : ""
  );

  // Images
  const [images, setImages] = useState<string[]>(
    existingProduct?.images?.length
      ? existingProduct.images
      : ["/images/prod-dell-latitude.jpg"]
  );
  const [customImageUrl, setCustomImageUrl] = useState("");

  // Specifications
  const [specs, setSpecs] = useState<Record<SpecFieldKey, string>>({
    processor: existingProduct?.processor ?? "",
    processorGeneration: existingProduct?.processorGeneration ?? "",
    ram: existingProduct?.ram ?? "",
    storageType: existingProduct?.storageType ?? "",
    storageCapacity: existingProduct?.storageCapacity ?? "",
    displaySize: existingProduct?.displaySize ?? "",
    graphics: existingProduct?.graphics ?? "",
    operatingSystem: existingProduct?.operatingSystem ?? "",
    batteryHealth: existingProduct?.batteryHealth ?? "",
    keyboardLayout: existingProduct?.keyboardLayout ?? "",
    chargerAvailability: existingProduct?.chargerAvailability ?? "",
  });

  // Inventory
  const [stockQuantity, setStockQuantity] = useState(
    existingProduct ? String(existingProduct.stockQuantity) : "5"
  );
  const [availability, setAvailability] = useState<AdminProductAvailability>(
    existingProduct?.availability ?? "In Stock"
  );
  const [storageLocation, setStorageLocation] = useState(
    existingProduct?.storageLocation ?? ""
  );
  const [serialNumber, setSerialNumber] = useState(
    existingProduct?.serialNumber ?? ""
  );

  // Warranty
  const [warrantyType, setWarrantyType] = useState(
    existingProduct?.warrantyType ?? "Store Hardware Warranty"
  );
  const [warrantyDuration, setWarrantyDuration] = useState(
    existingProduct?.warrantyDuration ?? "6 Months"
  );
  const [warrantyProvider, setWarrantyProvider] = useState(
    existingProduct?.warrantyProvider ?? "NAMMA TECH MART"
  );
  const [warrantyDescription, setWarrantyDescription] = useState(
    existingProduct?.warrantyDescription ?? ""
  );

  // Publishing
  const [publishStatus, setPublishStatus] = useState<AdminPublishStatus>(
    existingProduct?.publishStatus ?? "Published"
  );
  const [featured, setFeatured] = useState(existingProduct?.featured ?? false);
  const [active, setActive] = useState(existingProduct?.active ?? true);

  const selectedCategoryObj = useMemo(
    () => categories.find((c) => c.name === category),
    [categories, category]
  );

  const relevantSpecs = useMemo(
    () => getRelevantSpecFields(category),
    [category]
  );

  // Internal Margin Calculation
  const numPurchase = Number(purchasePrice) || 0;
  const numSelling = Number(sellingPrice) || 0;
  const numOffer = Number(offerPrice) || 0;
  const effectiveSell = numOffer > 0 ? numOffer : numSelling;
  const marginAmount = effectiveSell - numPurchase;
  const marginPct =
    effectiveSell > 0 ? Math.round((marginAmount / effectiveSell) * 100) : 0;

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const selected = Array.from(files);
    e.target.value = "";

    const uploadedUrls = await Promise.all(
      selected.map((file) => uploadImageFile(file))
    );
    setImages((prev) => [...prev, ...uploadedUrls]);
    pushToast("success", `${uploadedUrls.length} image(s) added.`);
  };

  const handleAddUrlImage = () => {
    const trimmed = customImageUrl.trim();
    if (!trimmed) return;
    setImages((prev) => [...prev, trimmed]);
    setCustomImageUrl("");
  };

  const moveImage = (index: number, direction: "up" | "down") => {
    setImages((prev) => {
      const next = [...prev];
      const swap = direction === "up" ? index - 1 : index + 1;
      if (swap < 0 || swap >= next.length) return prev;
      [next[index], next[swap]] = [next[swap], next[index]];
      return next;
    });
  };

  const setAsMainImage = (index: number) => {
    if (index === 0) return;
    setImages((prev) => {
      const picked = prev[index];
      return [picked, ...prev.filter((_, idx) => idx !== index)];
    });
  };

  const deleteImage = (index: number) => {
    if (images.length <= 1) {
      pushToast("error", "At least one product image is required.");
      return;
    }
    setImages((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const parsedStock = Math.max(0, parseInt(stockQuantity || "0", 10) || 0);

    if (!name.trim() || !sku.trim() || !brand.trim()) {
      pushToast("error", "Please fill Product Name, SKU, and Brand.");
      return;
    }

    const payload = {
      name: name.trim(),
      sku: sku.trim(),
      brand: brand.trim(),
      model: model.trim() || "Standard",
      category,
      subcategory: subcategory.trim() || "General",
      condition,
      description: description.trim(),
      purchasePrice: numPurchase,
      sellingPrice: numSelling,
      offerPrice: numOffer || numSelling,
      images,
      processor: specs.processor || "N/A",
      processorGeneration: specs.processorGeneration || "N/A",
      ram: specs.ram || "N/A",
      storageType: specs.storageType || "N/A",
      storageCapacity: specs.storageCapacity || "N/A",
      displaySize: specs.displaySize || "N/A",
      graphics: specs.graphics || "N/A",
      operatingSystem: specs.operatingSystem || "N/A",
      batteryHealth: specs.batteryHealth || "N/A",
      keyboardLayout: specs.keyboardLayout || "N/A",
      chargerAvailability: specs.chargerAvailability || "N/A",
      stockQuantity: parsedStock,
      availability: parsedStock === 0 ? "Out of Stock" : availability,
      storageLocation: storageLocation.trim() || "Main Store",
      serialNumber: serialNumber.trim() || "Pending Assignment",
      warrantyType,
      warrantyDuration,
      warrantyProvider,
      warrantyDescription: warrantyDescription.trim(),
      publishStatus,
      featured,
      active,
    };

    if (existingProduct) {
      updateProduct(existingProduct.id, payload);
    } else {
      addProduct(payload);
    }

    router.push("/admin/products");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <Link
            href="/admin/products"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-500 hover:text-[#3B6486] mb-1.5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Products</span>
          </Link>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
            {existingProduct ? "Edit Product" : "Add New Product"}
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/admin/products"
            className="rounded-xl border border-neutral-200 bg-white px-4 py-2.5 text-xs sm:text-sm font-bold text-[#1E293B] hover:bg-neutral-50"
          >
            Cancel
          </Link>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-5 py-2.5 text-xs sm:text-sm font-bold text-white shadow-md hover:bg-[#2D4F6C] cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>{existingProduct ? "Save Changes" : "Save Product"}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Main Form Column */}
        <div className="lg:col-span-8 space-y-6">
          {/* 1. Basic Information */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-[#1E293B] border-b border-neutral-100 pb-3">
              1. Basic Information
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Product Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g., Dell Latitude 5430 Business Laptop"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  SKU / Product ID *
                </label>
                <input
                  type="text"
                  required
                  value={sku}
                  onChange={(e) => setSku(e.target.value)}
                  placeholder="e.g., NTM-DEL-5430-RF"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Condition *
                </label>
                <select
                  value={condition}
                  onChange={(e) =>
                    setCondition(e.target.value as AdminProductCondition)
                  }
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                >
                  <option value="New">New</option>
                  <option value="Refurbished">Refurbished</option>
                  <option value="Second-hand">Second-hand</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Brand *
                </label>
                <input
                  type="text"
                  required
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                  placeholder="e.g., Dell, HP, Lenovo, ASUS"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Model
                </label>
                <input
                  type="text"
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  placeholder="e.g., Latitude 5430"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setSubcategory("");
                  }}
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Subcategory
                </label>
                <input
                  type="text"
                  list="subcat-suggestions"
                  value={subcategory}
                  onChange={(e) => setSubcategory(e.target.value)}
                  placeholder="Select or type subcategory"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
                <datalist id="subcat-suggestions">
                  {selectedCategoryObj?.subcategories.map((sub) => (
                    <option key={sub} value={sub} />
                  ))}
                </datalist>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe condition, testing highlights, and ideal use cases..."
                  className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Internal Pricing (Never Shown Publicly) */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
              <h2 className="text-base font-extrabold text-[#1E293B]">
                2. Internal Pricing
              </h2>
              <span className="rounded-full bg-amber-50 border border-amber-200 px-2.5 py-0.5 text-[11px] font-bold text-amber-800">
                Internal Only • Hidden on Public Storefront
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Purchase Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={purchasePrice}
                  onChange={(e) => setPurchasePrice(e.target.value)}
                  placeholder="28500"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Selling Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={sellingPrice}
                  onChange={(e) => setSellingPrice(e.target.value)}
                  placeholder="37500"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Offer Price (₹)
                </label>
                <input
                  type="number"
                  min={0}
                  value={offerPrice}
                  onChange={(e) => setOfferPrice(e.target.value)}
                  placeholder="35900"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-neutral-200 p-2.5 flex flex-col justify-center">
                <span className="text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  Internal Margin
                </span>
                <p
                  className={`text-sm font-extrabold mt-0.5 ${
                    marginAmount >= 0 ? "text-emerald-700" : "text-red-600"
                  }`}
                >
                  ₹{marginAmount.toLocaleString("en-IN")} ({marginPct}%)
                </p>
              </div>
            </div>
          </section>

          {/* 3. Product Images */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
              <h2 className="text-base font-extrabold text-[#1E293B]">
                3. Product Images
              </h2>
              <label className="inline-flex items-center gap-1.5 rounded-xl bg-[#1E293B] px-3.5 py-2 text-xs font-bold text-white hover:bg-[#3B6486] transition-colors cursor-pointer">
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Image(s)</span>
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Add by URL or Preset */}
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={customImageUrl}
                onChange={(e) => setCustomImageUrl(e.target.value)}
                placeholder="Paste image path or URL (e.g., /images/prod-dell-latitude.jpg)"
                className="flex-1 h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddUrlImage}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 h-10 text-xs font-bold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add URL</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] font-bold text-neutral-400 mr-1">
                Quick Presets:
              </span>
              {PRESET_IMAGES.map((preset) => (
                <button
                  key={preset.url}
                  type="button"
                  onClick={() => setImages((prev) => [...prev, preset.url])}
                  className="rounded-lg border border-neutral-200 bg-[#F8FAFC] px-2.5 py-1 text-[11px] font-semibold text-neutral-700 hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
                >
                  + {preset.label}
                </button>
              ))}
            </div>

            {/* Preview + Reorder Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3.5 pt-1">
              {images.map((img, idx) => (
                <div
                  key={`${img.slice(0, 32)}-${idx}`}
                  className={`rounded-xl border p-2.5 bg-[#F8FAFC] space-y-2 ${
                    idx === 0 ? "border-[#3B6486] ring-2 ring-[#3B6486]/15" : "border-neutral-200"
                  }`}
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img}
                      alt={`Product preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    {idx === 0 && (
                      <span className="absolute top-2 left-2 rounded bg-[#3B6486] px-2 py-0.5 text-[10px] font-bold uppercase text-white">
                        Main Image
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-1">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveImage(idx, "up")}
                        aria-label="Move image earlier"
                        className="rounded-lg border border-neutral-200 bg-white p-1.5 text-neutral-600 hover:text-[#1E293B] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === images.length - 1}
                        onClick={() => moveImage(idx, "down")}
                        aria-label="Move image later"
                        className="rounded-lg border border-neutral-200 bg-white p-1.5 text-neutral-600 hover:text-[#1E293B] disabled:opacity-40 cursor-pointer"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                      {idx !== 0 && (
                        <button
                          type="button"
                          onClick={() => setAsMainImage(idx)}
                          className="rounded-lg border border-neutral-200 bg-white px-2 py-1 text-[11px] font-bold text-[#1E293B] hover:border-[#3B6486] cursor-pointer"
                        >
                          Set Main
                        </button>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => deleteImage(idx)}
                      aria-label="Delete image"
                      className="rounded-lg border border-red-200 bg-white p-1.5 text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 4. Category-Relevant Specifications */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-3">
              <h2 className="text-base font-extrabold text-[#1E293B]">
                4. Technical Specifications
              </h2>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-neutral-200 px-3 py-1 text-[11px] font-semibold text-neutral-600">
                <Info className="h-3.5 w-3.5 text-[#3B6486]" />
                <span>Tailored for {category}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {relevantSpecs.map((fieldKey) => {
                const meta = SPEC_FIELD_META[fieldKey];
                return (
                  <div key={fieldKey}>
                    <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                      {meta.label}
                    </label>
                    <input
                      type="text"
                      value={specs[fieldKey]}
                      onChange={(e) =>
                        setSpecs((prev) => ({
                          ...prev,
                          [fieldKey]: e.target.value,
                        }))
                      }
                      placeholder={meta.placeholder}
                      className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                    />
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Sidebar Column: Inventory, Warranty, Publishing */}
        <div className="lg:col-span-4 space-y-6">
          {/* 5. Publishing Controls */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-[#1E293B] border-b border-neutral-100 pb-3">
              Publishing
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Visibility Status
              </label>
              <select
                value={publishStatus}
                onChange={(e) =>
                  setPublishStatus(e.target.value as AdminPublishStatus)
                }
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              >
                <option value="Published">Published</option>
                <option value="Draft">Draft</option>
              </select>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-3 cursor-pointer">
              <div className="flex items-center gap-2">
                <Star
                  className={`h-4 w-4 ${
                    featured ? "fill-[#3B6486] text-[#3B6486]" : "text-neutral-400"
                  }`}
                />
                <span className="text-sm font-bold text-[#1E293B]">
                  Featured Product
                </span>
              </div>
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
                className="h-4 w-4 accent-[#3B6486]"
              />
            </label>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-3 cursor-pointer">
              <span className="text-sm font-bold text-[#1E293B]">
                Active Listing
              </span>
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="h-4 w-4 accent-[#3B6486]"
              />
            </label>
          </section>

          {/* 6. Inventory */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-[#1E293B] border-b border-neutral-100 pb-3">
              Inventory &amp; Tracking
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Stock Quantity
              </label>
              <input
                type="number"
                min={0}
                value={stockQuantity}
                onChange={(e) => {
                  const val = Math.max(0, parseInt(e.target.value || "0", 10) || 0);
                  setStockQuantity(String(val));
                  if (val === 0) setAvailability("Out of Stock");
                }}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-bold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Availability
              </label>
              <select
                value={availability}
                onChange={(e) =>
                  setAvailability(e.target.value as AdminProductAvailability)
                }
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              >
                <option value="In Stock">In Stock</option>
                <option value="Limited Stock">Limited Stock</option>
                <option value="Out of Stock">Out of Stock</option>
                <option value="Available on Order">Available on Order</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Storage Location
              </label>
              <input
                type="text"
                value={storageLocation}
                onChange={(e) => setStorageLocation(e.target.value)}
                placeholder="e.g., Rack A1 - Shelf 2"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Serial Number / Asset ID
              </label>
              <input
                type="text"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value)}
                placeholder="e.g., SN-DL5430-88412"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>
          </section>

          {/* 7. Warranty */}
          <section className="rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
            <h2 className="text-base font-extrabold text-[#1E293B] border-b border-neutral-100 pb-3">
              Warranty Details
            </h2>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Warranty Type
              </label>
              <input
                type="text"
                value={warrantyType}
                onChange={(e) => setWarrantyType(e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Warranty Duration
              </label>
              <input
                type="text"
                value={warrantyDuration}
                onChange={(e) => setWarrantyDuration(e.target.value)}
                placeholder="e.g., 6 Months / 1 Year"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Warranty Provider
              </label>
              <input
                type="text"
                value={warrantyProvider}
                onChange={(e) => setWarrantyProvider(e.target.value)}
                placeholder="e.g., NAMMA TECH MART / Dell India"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Warranty Description
              </label>
              <textarea
                rows={2}
                value={warrantyDescription}
                onChange={(e) => setWarrantyDescription(e.target.value)}
                placeholder="What components are covered..."
                className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>
          </section>
        </div>
      </div>
    </form>
  );
}
