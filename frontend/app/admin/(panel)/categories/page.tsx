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
  FolderTree,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import { ConfirmModal } from "@/components/admin/ConfirmModal";
import type { AdminCategory } from "@/lib/admin/types";

export default function AdminCategoriesPage() {
  const {
    categories,
    addCategory,
    updateCategory,
    deleteCategory,
    moveCategoryOrder,
  } = useAdmin();

  const sortedCategories = [...categories].sort(
    (a, b) => a.displayOrder - b.displayOrder
  );

  const [editing, setEditing] = useState<AdminCategory | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<AdminCategory | null>(null);

  const [catName, setCatName] = useState("");
  const [catImage, setCatImage] = useState("/images/prod-dell-latitude.jpg");
  const [catEnabled, setCatEnabled] = useState(true);
  const [subInput, setSubInput] = useState("");
  const [subcategories, setSubcategories] = useState<string[]>([]);

  const openAddModal = () => {
    setEditing(null);
    setCatName("");
    setCatImage("/images/prod-dell-latitude.jpg");
    setCatEnabled(true);
    setSubcategories([]);
    setSubInput("");
    setModalOpen(true);
  };

  const openEditModal = (cat: AdminCategory) => {
    setEditing(cat);
    setCatName(cat.name);
    setCatImage(cat.image);
    setCatEnabled(cat.enabled);
    setSubcategories([...cat.subcategories]);
    setSubInput("");
    setModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setCatImage(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const handleAddSub = () => {
    const trimmed = subInput.trim();
    if (!trimmed || subcategories.includes(trimmed)) return;
    setSubcategories((prev) => [...prev, trimmed]);
    setSubInput("");
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!catName.trim()) return;

    if (editing) {
      updateCategory(editing.id, {
        name: catName.trim(),
        image: catImage.trim() || "/images/prod-dell-latitude.jpg",
        enabled: catEnabled,
        subcategories,
      });
    } else {
      addCategory({
        name: catName.trim(),
        image: catImage.trim() || "/images/prod-dell-latitude.jpg",
        enabled: catEnabled,
        subcategories,
      });
    }
    setModalOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#F29935]">
            Taxonomy
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#252525]">
            Category Management
          </h1>
        </div>
        <button
          type="button"
          onClick={openAddModal}
          className="inline-flex items-center gap-2 rounded-xl bg-[#F29935] px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm hover:bg-[#df8520] transition-colors self-start sm:self-auto cursor-pointer"
        >
          <Plus className="h-4 w-4" />
          <span>Add Category</span>
        </button>
      </div>

      <div className="rounded-2xl border border-neutral-200 bg-white shadow-xs overflow-hidden">
        {sortedCategories.length === 0 ? (
          <div className="py-14 text-center px-4">
            <FolderTree className="h-10 w-10 text-[#F29935] mx-auto mb-3" />
            <p className="font-bold text-[#252525]">No Categories Added</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-neutral-200 bg-[#F8F8F8] text-[11px] font-extrabold uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-4">Order</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Subcategories</th>
                  <th className="py-3.5 px-4">Status</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-sm">
                {sortedCategories.map((cat, idx) => (
                  <tr
                    key={cat.id}
                    className="hover:bg-[#F8F8F8]/70 transition-colors"
                  >
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <span className="font-mono text-xs font-bold text-neutral-500 w-5">
                          #{cat.displayOrder}
                        </span>
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => moveCategoryOrder(cat.id, "up")}
                          aria-label={`Move ${cat.name} up`}
                          className="rounded-lg border border-neutral-200 bg-white p-1 text-neutral-600 hover:border-[#F29935] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === sortedCategories.length - 1}
                          onClick={() => moveCategoryOrder(cat.id, "down")}
                          aria-label={`Move ${cat.name} down`}
                          className="rounded-lg border border-neutral-200 bg-white p-1 text-neutral-600 hover:border-[#F29935] disabled:opacity-35 cursor-pointer"
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3 min-w-[180px]">
                        <div className="h-11 w-14 rounded-lg overflow-hidden bg-[#F8F8F8] border border-neutral-200 shrink-0">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={cat.image}
                            alt={cat.name}
                            className="h-full w-full object-cover"
                          />
                        </div>
                        <span className="font-bold text-[#252525]">
                          {cat.name}
                        </span>
                      </div>
                    </td>

                    <td className="py-3.5 px-4">
                      <div className="flex flex-wrap gap-1.5 max-w-md">
                        {cat.subcategories.length === 0 ? (
                          <span className="text-xs text-neutral-400">
                            No subcategories
                          </span>
                        ) : (
                          cat.subcategories.map((sub) => (
                            <span
                              key={sub}
                              className="rounded-md bg-[#F8F8F8] border border-neutral-200 px-2 py-0.5 text-[11px] font-semibold text-neutral-700"
                            >
                              {sub}
                            </span>
                          ))
                        )}
                      </div>
                    </td>

                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() =>
                          updateCategory(cat.id, { enabled: !cat.enabled })
                        }
                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors cursor-pointer ${
                          cat.enabled
                            ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                            : "bg-neutral-100 text-neutral-500 hover:bg-neutral-200"
                        }`}
                      >
                        {cat.enabled ? "Enabled" : "Disabled"}
                      </button>
                    </td>

                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEditModal(cat)}
                          aria-label={`Edit ${cat.name}`}
                          className="rounded-lg border border-neutral-200 bg-white p-2 text-neutral-700 hover:border-[#F29935] hover:text-[#F29935] cursor-pointer"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(cat)}
                          aria-label={`Delete ${cat.name}`}
                          className="rounded-lg border border-red-200 bg-white p-2 text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Category Modal */}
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
            className="relative z-10 w-full max-w-lg rounded-2xl border border-neutral-200 bg-white p-6 shadow-2xl space-y-4 animate-card-pop max-h-[90vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3">
              <h2 className="text-lg font-extrabold text-[#252525]">
                {editing ? "Edit Category" : "Add Category"}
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
                Category Name *
              </label>
              <input
                type="text"
                required
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="e.g., Workstation Laptops"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
                  Category Image
                </label>
                <label className="inline-flex items-center gap-1.5 rounded-lg bg-[#252525] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#F29935] cursor-pointer">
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
                value={catImage}
                onChange={(e) => setCatImage(e.target.value)}
                placeholder="/images/prod-dell-latitude.jpg"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
              />
              {catImage && (
                <div className="h-28 w-40 rounded-xl overflow-hidden border border-neutral-200 bg-[#F8F8F8]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={catImage}
                    alt="Category preview"
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
                Subcategories
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={subInput}
                  onChange={(e) => setSubInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      handleAddSub();
                    }
                  }}
                  placeholder="Add subcategory name..."
                  className="flex-1 h-10 rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 text-sm text-[#252525] focus:border-[#F29935] focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAddSub}
                  className="rounded-xl bg-[#252525] px-4 text-xs font-bold text-white hover:bg-[#F29935] cursor-pointer"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {subcategories.map((sub) => (
                  <span
                    key={sub}
                    className="inline-flex items-center gap-1 rounded-full bg-[#F8F8F8] border border-neutral-200 px-3 py-1 text-xs font-semibold text-[#252525]"
                  >
                    <span>{sub}</span>
                    <button
                      type="button"
                      onClick={() =>
                        setSubcategories((prev) =>
                          prev.filter((item) => item !== sub)
                        )
                      }
                      className="text-neutral-400 hover:text-red-600 cursor-pointer"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </span>
                ))}
              </div>
            </div>

            <label className="flex items-center justify-between rounded-xl border border-neutral-200 bg-[#F8F8F8] px-3.5 py-2.5 cursor-pointer">
              <span className="text-sm font-bold text-[#252525]">
                Enable Category on Storefront
              </span>
              <input
                type="checkbox"
                checked={catEnabled}
                onChange={(e) => setCatEnabled(e.target.checked)}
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
                {editing ? "Save Changes" : "Create Category"}
              </button>
            </div>
          </form>
        </div>
      )}

      <ConfirmModal
        open={Boolean(deleteTarget)}
        title="Delete Category?"
        description={`Remove "${
          deleteTarget?.name ?? ""
        }" from category listings? Existing products keep their category name until reassigned.`}
        confirmLabel="Delete Category"
        onCancel={() => setDeleteTarget(null)}
        onConfirm={() => {
          if (deleteTarget) {
            deleteCategory(deleteTarget.id);
            setDeleteTarget(null);
          }
        }}
      />
    </div>
  );
}
