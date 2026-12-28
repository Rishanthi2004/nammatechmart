"use client";

import { useState } from "react";
import {
  Plus,
  ArrowUp,
  ArrowDown,
  Edit3,
  Trash2,
  Upload,
  X,
  Monitor,
  Smartphone,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import type { AdminBanner } from "@/lib/admin/types";

export default function AdminBannersPage() {
  const {
    banners,
    addBanner,
    updateBanner,
    deleteBanner,
    moveBannerOrder,
  } = useAdmin();

  const sortedBanners = [...banners].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminBanner | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminBanner | null>(null);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ctaLabel, setCtaLabel] = useState("Explore Offers");
  const [ctaHref, setCtaHref] = useState("/offers");
  const [desktopImage, setDesktopImage] = useState("/images/hero-tech.jpg");
  const [mobileImage, setMobileImage] = useState("/images/prod-asus-laptop.jpg");
  const [active, setActive] = useState(true);

  const openAdd = () => {
    setEditing(null);
    setTitle("");
    setDescription("");
    setCtaLabel("Explore Offers");
    setCtaHref("/offers");
    setDesktopImage("/images/hero-tech.jpg");
    setMobileImage("/images/prod-asus-laptop.jpg");
    setActive(true);
    setModalOpen(true);
  };

  const openEdit = (banner: AdminBanner) => {
    setEditing(banner);
    setTitle(banner.title);
    setDescription(banner.description);
    setCtaLabel(banner.ctaLabel);
    setCtaHref(banner.ctaHref);
    setDesktopImage(banner.desktopImage);
    setMobileImage(banner.mobileImage);
    setActive(banner.active);
    setModalOpen(true);
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    target: "desktop" | "mobile"
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        if (target === "desktop") setDesktopImage(reader.result);
        else setMobileImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const payload = {
      title: title.trim(),
      description: description.trim(),
      ctaLabel: ctaLabel.trim() || "Explore Now",
      ctaHref: ctaHref.trim() || "/products",
      desktopImage: desktopImage.trim() || "/images/hero-tech.jpg",
      mobileImage: mobileImage.trim() || "/images/prod-asus-laptop.jpg",
      active,
    };

    if (editing) {
      updateBanner(editing.id, payload);
    } else {
      addBanner(payload);
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F29935]">
            Promotions
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252525]">
            Banner Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F29935] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#df8520] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Banner</span>
        </button>
      </div>

      {/* Banner List */}
      <div className="space-y-4">
        {sortedBanners.map((banner, idx) => (
          <div
            key={banner.id}
            className="rounded-2xl border border-neutral-200 bg-white p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          >
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1 min-w-0">
              {/* Order Controls */}
              <div className="flex sm:flex-col items-center gap-1.5 shrink-0">
                <span className="font-mono text-xs font-bold text-neutral-500">
                  #{banner.displayOrder}
                </span>
                <button
                  type="button"
                  disabled={idx === 0}
                  onClick={() => moveBannerOrder(banner.id, "up")}
                  aria-label="Move banner up"
                  className="rounded-lg border border-neutral-200 p-1 text-neutral-600 hover:border-[#F29935] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  disabled={idx === sortedBanners.length - 1}
                  onClick={() => moveBannerOrder(banner.id, "down")}
                  aria-label="Move banner down"
                  className="rounded-lg border border-neutral-200 p-1 text-neutral-600 hover:border-[#F29935] disabled:opacity-35 cursor-pointer"
                >
                  <ArrowDown className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Desktop + Mobile Previews */}
              <div className="flex items-center gap-3 shrink-0">
                <div className="space-y-1 text-center">
                  <div className="h-20 w-36 rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={banner.desktopImage}
                      alt={`${banner.title} desktop`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                    <Monitor className="h-3 w-3" /> Desktop
                  </span>
                </div>

                <div className="space-y-1 text-center">
                  <div className="h-20 w-16 rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F8]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={banner.mobileImage}
                      alt={`${banner.title} mobile`}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold text-neutral-400">
                    <Smartphone className="h-3 w-3" /> Mobile
                  </span>
                </div>
              </div>

              {/* Banner Details */}
              <div className="min-w-0 space-y-1">
                <h2 className="text-base font-extrabold text-[#252525]">
                  {banner.title}
                </h2>
                <p className="text-xs sm:text-sm text-neutral-600 line-clamp-2">
                  {banner.description}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs">
                  <span className="rounded-md bg-[#F8F8F8] border border-neutral-200 px-2.5 py-0.5 font-semibold text-[#252525]">
                    CTA: {banner.ctaLabel}
                  </span>
                  <span className="font-mono text-[11px] text-neutral-400">
                    {banner.ctaHref}
                  </span>
                </div>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-2 shrink-0 justify-end">
              <button
                type="button"
                onClick={() =>
                  updateBanner(banner.id, { active: !banner.active })
                }
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                  banner.active
                    ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                    : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                }`}
              >
                {banner.active ? "Active" : "Inactive"}
              </button>
              <button
                type="button"
                onClick={() => openEdit(banner)}
                aria-label={`Edit ${banner.title}`}
                className="rounded-lg border border-neutral-200 p-2 text-neutral-700 hover:border-[#F29935] hover:text-[#F29935] cursor-pointer"
              >
                <Edit3 className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(banner)}
                aria-label={`Delete ${banner.title}`}
                className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Banner Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setModalOpen(false)}
          />
          <form
            onSubmit={handleSave}
            className="relative z-10 w-full max-w-xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-lg font-extrabold text-[#252525]">
                {editing ? "Edit Banner" : "Add Promotional Banner"}
              </h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:text-[#252525] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Banner Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., YEAR-END TECH UPGRADE EVENT"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Description
              </label>
              <textarea
                rows={2}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short campaign summary..."
                className="w-full rounded-xl border border-neutral-200 bg-[#F8F8F8] p-3 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={ctaLabel}
                  onChange={(e) => setCtaLabel(e.target.value)}
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  CTA Target URL
                </label>
                <input
                  type="text"
                  value={ctaHref}
                  onChange={(e) => setCtaHref(e.target.value)}
                  placeholder="/laptops"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 font-mono text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Desktop Banner
                  </label>
                  <label className="inline-flex items-center gap-1 rounded-lg bg-[#252525] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#F29935] cursor-pointer">
                    <Upload className="h-3 w-3" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "desktop")}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={desktopImage}
                  onChange={(e) => setDesktopImage(e.target.value)}
                  className="w-full h-9 rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3 text-xs"
                />
                <div className="h-24 w-full rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F8]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={desktopImage}
                    alt="Desktop preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                    Mobile Banner
                  </label>
                  <label className="inline-flex items-center gap-1 rounded-lg bg-[#252525] px-2.5 py-1 text-[11px] font-bold text-white hover:bg-[#F29935] cursor-pointer">
                    <Upload className="h-3 w-3" />
                    <span>Upload</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, "mobile")}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={mobileImage}
                  onChange={(e) => setMobileImage(e.target.value)}
                  className="w-full h-9 rounded-lg border border-neutral-200 bg-[#F8F8F8] px-3 text-xs"
                />
                <div className="h-24 w-full rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F8]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={mobileImage}
                    alt="Mobile preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 py-2.5 cursor-pointer">
              <span className="text-sm font-bold text-[#252525]">
                Activate Banner
              </span>
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="h-4 w-4 accent-[#F29935]"
              />
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-xs font-bold text-[#252525] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#F29935] px-5 py-2 text-xs font-bold text-white hover:bg-[#df8520] cursor-pointer"
              >
                {editing ? "Save Changes" : "Create Banner"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Banner?"
        description={`Remove "${deleteTarget?.title ?? ""}" from promotional banners?`}
        confirmLabel="Delete Banner"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteBanner(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
