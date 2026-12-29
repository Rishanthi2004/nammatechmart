"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Plus,
  Search,
  ArrowUp,
  ArrowDown,
  Edit3,
  Trash2,
  Upload,
  X,
  Tag,
  Sparkles,
  Calendar,
  ExternalLink,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import type {
  AdminOffer,
  AdminOfferColorTheme,
  AdminOfferType,
} from "@/lib/admin/types";

const OFFER_TYPES: AdminOfferType[] = [
  "Hero Offer Banner",
  "Partner Strip Offer",
  "Spotlight Deal",
];

const COLOR_THEMES: {
  value: AdminOfferColorTheme;
  label: string;
  swatch: string;
}[] = [
  { value: "orange", label: "Orange & Charcoal", swatch: "bg-[#3B6486]" },
  { value: "blue", label: "Cobalt Blue & Teal", swatch: "bg-blue-600" },
  { value: "emerald", label: "Emerald Teal", swatch: "bg-emerald-600" },
  { value: "purple", label: "Royal Violet & Orange", swatch: "bg-violet-600" },
];

export default function AdminOffersPage() {
  const { offers, addOffer, updateOffer, deleteOffer, moveOfferOrder } =
    useAdmin();

  const [typeFilter, setTypeFilter] = useState<"All" | AdminOfferType>("All");
  const [search, setSearch] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<AdminOffer | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<AdminOffer | null>(null);

  // Modal fields
  const [type, setType] = useState<AdminOfferType>("Hero Offer Banner");
  const [badgeText, setBadgeText] = useState("NEW OFFER");
  const [title, setTitle] = useState("");
  const [highlightText, setHighlightText] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [validityLabel, setValidityLabel] = useState("Valid till 31st Dec'26");
  const [ctaLabel, setCtaLabel] = useState("Explore Offers");
  const [ctaHref, setCtaHref] = useState("/offers");
  const [whatsappMessage, setWhatsappMessage] = useState(
    "Hi NAMMA TECH MART, I would like to claim this offer."
  );
  const [image, setImage] = useState("/images/refurbished-laptops.jpg");
  const [colorTheme, setColorTheme] = useState<AdminOfferColorTheme>("orange");
  const [active, setActive] = useState(true);

  const sortedOffers = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...offers]
      .sort((a, b) => a.displayOrder - b.displayOrder)
      .filter((o) => {
        if (typeFilter !== "All" && o.type !== typeFilter) return false;
        if (q) {
          const hay =
            `${o.title} ${o.highlightText} ${o.badgeText} ${o.subtitle}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });
  }, [offers, typeFilter, search]);

  const activeCount = offers.filter((o) => o.active).length;

  const openAdd = () => {
    setEditing(null);
    setType("Hero Offer Banner");
    setBadgeText("LIMITED OFFER");
    setTitle("");
    setHighlightText("");
    setSubtitle("");
    setValidityLabel("Valid till 31st Dec'26");
    setCtaLabel("Explore Offers");
    setCtaHref("/offers");
    setWhatsappMessage(
      "Hi NAMMA TECH MART, I would like to know more about this offer."
    );
    setImage("/images/refurbished-laptops.jpg");
    setColorTheme("orange");
    setActive(true);
    setModalOpen(true);
  };

  const openEdit = (offer: AdminOffer) => {
    setEditing(offer);
    setType(offer.type);
    setBadgeText(offer.badgeText);
    setTitle(offer.title);
    setHighlightText(offer.highlightText);
    setSubtitle(offer.subtitle);
    setValidityLabel(offer.validityLabel);
    setCtaLabel(offer.ctaLabel);
    setCtaHref(offer.ctaHref);
    setWhatsappMessage(offer.whatsappMessage);
    setImage(offer.image);
    setColorTheme(offer.colorTheme);
    setActive(offer.active);
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !highlightText.trim()) return;

    const payload = {
      type,
      badgeText: badgeText.trim() || "OFFER",
      title: title.trim(),
      highlightText: highlightText.trim(),
      subtitle: subtitle.trim(),
      validityLabel: validityLabel.trim() || "Limited Time Offer",
      ctaLabel: ctaLabel.trim() || "Explore Now",
      ctaHref: ctaHref.trim() || "/offers",
      whatsappMessage:
        whatsappMessage.trim() ||
        "Hi NAMMA TECH MART, I would like to enquire about this offer.",
      image: image.trim() || "/images/hero-tech.jpg",
      colorTheme,
      active,
    };

    if (editing) {
      updateOffer(editing.id, payload);
    } else {
      addOffer(payload);
    }
    setModalOpen(false);
  };

  const getThemeBadge = (theme: AdminOfferColorTheme) => {
    const found = COLOR_THEMES.find((c) => c.value === theme);
    return found ?? COLOR_THEMES[0];
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B6486]">
            Campaigns &amp; Deals
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
            Offer Management
          </h1>
          <p className="text-xs sm:text-sm text-neutral-500 mt-0.5">
            Create, reorder, and toggle Hero Offer Banners, Partner Strip
            Offers, and Watch Out Spotlight Deals.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <Link
            href="/offers"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-bold text-[#1E293B] hover:border-[#1E293B] transition-colors"
          >
            <span>Preview Live Offers</span>
            <ExternalLink className="h-3.5 w-3.5 text-[#3B6486]" />
          </Link>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#2D4F6C] transition-colors cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create Offer</span>
          </button>
        </div>
      </div>

      {/* Summary Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
          <p className="text-xs font-bold text-neutral-500">Total Offers</p>
          <p className="text-2xl font-extrabold text-[#1E293B] mt-1">
            {offers.length}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
          <p className="text-xs font-bold text-neutral-500">Active Offers</p>
          <p className="text-2xl font-extrabold text-emerald-600 mt-1">
            {activeCount}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
          <p className="text-xs font-bold text-neutral-500">Inactive Offers</p>
          <p className="text-2xl font-extrabold text-neutral-500 mt-1">
            {offers.length - activeCount}
          </p>
        </div>
        <div className="rounded-xl border border-neutral-200 bg-white p-3.5 shadow-xs">
          <p className="text-xs font-bold text-neutral-500">Offer Placements</p>
          <p className="text-2xl font-extrabold text-[#3B6486] mt-1">3</p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="rounded-2xl border border-neutral-200 bg-white p-4 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {(["All", ...OFFER_TYPES] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTypeFilter(t)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                typeFilter === t
                  ? "bg-[#3B6486] text-white shadow-xs"
                  : "bg-[#F8FAFC] text-neutral-600 hover:text-[#1E293B]"
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search offer title or badge..."
            className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] pl-10 pr-3 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      {/* Offers List */}
      <div className="space-y-3.5">
        {sortedOffers.length === 0 ? (
          <div className="rounded-2xl border border-neutral-200 bg-white py-14 text-center px-4">
            <Tag className="h-10 w-10 text-[#3B6486] mx-auto mb-3" />
            <p className="text-base font-bold text-[#1E293B]">
              No Matching Offers Found
            </p>
            <p className="text-xs text-neutral-500 mt-1">
              Adjust your filter or create a new promotional offer.
            </p>
          </div>
        ) : (
          sortedOffers.map((offer, idx) => {
            const themeInfo = getThemeBadge(offer.colorTheme);
            return (
              <div
                key={offer.id}
                className="rounded-2xl border border-neutral-200 bg-white p-4 sm:p-5 shadow-xs flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:border-[#3B6486]/50 transition-colors"
              >
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 flex-1 min-w-0">
                  {/* Reorder Controls */}
                  <div className="flex sm:flex-col items-center gap-1.5 shrink-0">
                    <span className="font-mono text-xs font-bold text-neutral-500">
                      #{offer.displayOrder}
                    </span>
                    <button
                      type="button"
                      disabled={idx === 0}
                      onClick={() => moveOfferOrder(offer.id, "up")}
                      aria-label={`Move ${offer.title} up`}
                      className="rounded-lg border border-neutral-200 p-1 text-neutral-600 hover:border-[#3B6486] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowUp className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      disabled={idx === sortedOffers.length - 1}
                      onClick={() => moveOfferOrder(offer.id, "down")}
                      aria-label={`Move ${offer.title} down`}
                      className="rounded-lg border border-neutral-200 p-1 text-neutral-600 hover:border-[#3B6486] disabled:opacity-35 cursor-pointer"
                    >
                      <ArrowDown className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {/* Thumbnail */}
                  <div className="relative h-20 w-32 rounded-xl overflow-hidden border border-neutral-200 bg-[#F8FAFC] shrink-0">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={offer.image}
                      alt={offer.title}
                      className="h-full w-full object-cover"
                    />
                    <span
                      className={`absolute bottom-1.5 left-1.5 h-2.5 w-6 rounded-full border border-white shadow-xs ${themeInfo.swatch}`}
                      title={themeInfo.label}
                    />
                  </div>

                  {/* Copy & Metadata */}
                  <div className="min-w-0 space-y-1.5 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-md bg-[#1E293B] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                        {offer.type}
                      </span>
                      <span className="rounded-md bg-[#3B6486]/15 border border-[#3B6486]/30 px-2 py-0.5 text-[10px] font-extrabold text-[#2D4F6C]">
                        {offer.badgeText}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-neutral-500">
                        <Calendar className="h-3 w-3 text-[#3B6486]" />
                        <span>{offer.validityLabel}</span>
                      </span>
                    </div>

                    <h2 className="text-sm sm:text-base font-extrabold text-[#1E293B]">
                      {offer.title}{" "}
                      <span className="text-[#3B6486]">
                        — {offer.highlightText}
                      </span>
                    </h2>

                    <p className="text-xs text-neutral-600 line-clamp-1">
                      {offer.subtitle}
                    </p>

                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-neutral-500">
                      <span className="font-semibold text-[#1E293B]">
                        CTA: {offer.ctaLabel}
                      </span>
                      <span>•</span>
                      <span className="font-mono">{offer.ctaHref}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 shrink-0 justify-end">
                  <button
                    type="button"
                    onClick={() =>
                      updateOffer(offer.id, { active: !offer.active })
                    }
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                      offer.active
                        ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                        : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                    }`}
                  >
                    {offer.active ? "Active" : "Inactive"}
                  </button>
                  <button
                    type="button"
                    onClick={() => openEdit(offer)}
                    aria-label={`Edit ${offer.title}`}
                    className="rounded-lg border border-neutral-200 p-2 text-neutral-700 hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeleteTarget(offer)}
                    aria-label={`Delete ${offer.title}`}
                    className="rounded-lg border border-red-200 p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Create / Edit Offer Modal */}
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
            className="relative z-10 w-full max-w-2xl rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#3B6486]" />
                <h2 className="text-lg font-extrabold text-[#1E293B]">
                  {editing ? "Edit Promotional Offer" : "Create New Offer"}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1 text-neutral-400 hover:text-[#1E293B] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Offer Placement Type
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as AdminOfferType)}
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                >
                  {OFFER_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Badge Label / Code *
                </label>
                <input
                  type="text"
                  required
                  value={badgeText}
                  onChange={(e) => setBadgeText(e.target.value)}
                  placeholder="e.g., NTM+ / EMI / YEAR-END"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-bold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Offer Headline *
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., SMART TECH SAVINGS."
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Benefit Highlight *
                </label>
                <input
                  type="text"
                  required
                  value={highlightText}
                  onChange={(e) => setHighlightText(e.target.value)}
                  placeholder="e.g., Up to 10% Instant Benefits*"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Subtitle / Terms Summary
                </label>
                <input
                  type="text"
                  value={subtitle}
                  onChange={(e) => setSubtitle(e.target.value)}
                  placeholder="Short description of eligible hardware..."
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Validity Text
                </label>
                <input
                  type="text"
                  value={validityLabel}
                  onChange={(e) => setValidityLabel(e.target.value)}
                  placeholder="Valid till 31st Dec'26"
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  Colour Theme
                </label>
                <select
                  value={colorTheme}
                  onChange={(e) =>
                    setColorTheme(e.target.value as AdminOfferColorTheme)
                  }
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                >
                  {COLOR_THEMES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  CTA Button Label
                </label>
                <input
                  type="text"
                  value={ctaLabel}
                  onChange={(e) => setCtaLabel(e.target.value)}
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                  CTA Target Path
                </label>
                <input
                  type="text"
                  value={ctaHref}
                  onChange={(e) => setCtaHref(e.target.value)}
                  className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 font-mono text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Offer Background Image
                </label>
                <label className="inline-flex items-center gap-1 rounded-lg bg-[#1E293B] px-3 py-1 text-[11px] font-bold text-white hover:bg-[#3B6486] cursor-pointer">
                  <Upload className="h-3 w-3" />
                  <span>Upload Image</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              </div>
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                className="w-full h-9 rounded-lg border border-neutral-200 bg-[#F8FAFC] px-3 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                WhatsApp Enquiry Message
              </label>
              <textarea
                rows={2}
                value={whatsappMessage}
                onChange={(e) => setWhatsappMessage(e.target.value)}
                className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-xs sm:text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 py-2.5 cursor-pointer">
              <span className="text-sm font-bold text-[#1E293B]">
                Offer Active on Storefront
              </span>
              <input
                type="checkbox"
                checked={active}
                onChange={(e) => setActive(e.target.checked)}
                className="h-4 w-4 accent-[#3B6486]"
              />
            </label>

            <div className="flex justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-xl border border-neutral-200 px-4 py-2 text-xs font-bold text-[#1E293B] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#3B6486] px-5 py-2 text-xs font-bold text-white hover:bg-[#2D4F6C] cursor-pointer"
              >
                {editing ? "Save Changes" : "Create Offer"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Offer?"
        description={`Remove "${deleteTarget?.title ?? ""}" from Offer Management?`}
        confirmLabel="Delete Offer"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteOffer(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
