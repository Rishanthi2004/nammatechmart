"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  Clock,
  Share2,
  Megaphone,
} from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";
import type { ContactSettingsData } from "@/lib/admin/types";

function ContactSettingsForm({
  initialSettings,
  onSave,
}: {
  initialSettings: ContactSettingsData;
  onSave: (data: ContactSettingsData) => void;
}) {
  const [form, setForm] = useState<ContactSettingsData>(initialSettings);

  const handleChange = <K extends keyof ContactSettingsData>(
    key: K,
    value: ContactSettingsData[K]
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...form,
      pageTitle: form.pageTitle.trim() || "Contact NAMMA TECH MART",
      email: form.email.trim() || "sales@nammatechmart.com",
      phoneDisplay: form.phoneDisplay.trim() || "+91 98XXX XXXXX",
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-6"
      >
        {/* 1. Contact Page Hero & Support Box */}
        <div className="space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] border-b border-neutral-100 pb-2">
            Contact Us Page Copy
          </h2>
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Page Heading
            </label>
            <input
              type="text"
              required
              value={form.pageTitle}
              onChange={(e) => handleChange("pageTitle", e.target.value)}
              className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Page Subtitle
            </label>
            <textarea
              rows={2}
              value={form.pageSubtitle}
              onChange={(e) => handleChange("pageSubtitle", e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Support Card Heading
              </label>
              <input
                type="text"
                value={form.supportTitle}
                onChange={(e) => handleChange("supportTitle", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Displayed Contact Number
              </label>
              <input
                type="text"
                value={form.phoneDisplay}
                onChange={(e) => handleChange("phoneDisplay", e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Support Card Description
            </label>
            <textarea
              rows={2}
              value={form.supportDescription}
              onChange={(e) =>
                handleChange("supportDescription", e.target.value)
              }
              className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* 2. Store Email, Address & Hours */}
        <div className="space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] border-b border-neutral-100 pb-2">
            Store Address, Hours &amp; Footer Info
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Sales / Support Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Business Hours
              </label>
              <input
                type="text"
                value={form.workingHours}
                onChange={(e) => handleChange("workingHours", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Store Location / Address
            </label>
            <textarea
              rows={2}
              value={form.address}
              onChange={(e) => handleChange("address", e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Google Maps Directions Link (Optional)
            </label>
            <input
              type="url"
              value={form.googleMapsUrl}
              onChange={(e) => handleChange("googleMapsUrl", e.target.value)}
              placeholder="https://maps.google.com/?q=..."
              className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Top Announcement Bar Text
            </label>
            <input
              type="text"
              value={form.announcementText}
              onChange={(e) => handleChange("announcementText", e.target.value)}
              className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* 3. Social Media Links */}
        <div className="space-y-4">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#1E293B] border-b border-neutral-100 pb-2">
            Social Media Links
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Instagram URL
              </label>
              <input
                type="url"
                value={form.instagramUrl}
                onChange={(e) => handleChange("instagramUrl", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Facebook URL
              </label>
              <input
                type="url"
                value={form.facebookUrl}
                onChange={(e) => handleChange("facebookUrl", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                YouTube URL
              </label>
              <input
                type="url"
                value={form.youtubeUrl}
                onChange={(e) => handleChange("youtubeUrl", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                LinkedIn URL
              </label>
              <input
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => handleChange("linkedinUrl", e.target.value)}
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm text-[#1E293B] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-extrabold text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer"
        >
          <CheckCircle2 className="h-4 w-4" />
          <span>Save Contact Us Settings</span>
        </button>
      </form>

      {/* Live Preview */}
      <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-extrabold text-[#1E293B]">
            Live Contact Page Preview
          </h2>
          <Link
            href="/contact"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
          >
            <span>Open /contact</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-[#F8FAFC] p-4 space-y-2">
          <p className="text-base font-extrabold text-[#1E293B]">
            {form.pageTitle}
          </p>
          <p className="text-xs text-neutral-600 leading-relaxed">
            {form.pageSubtitle}
          </p>
        </div>

        <div className="rounded-xl bg-[#1E293B] text-white p-4 space-y-2">
          <span className="text-[10px] font-bold uppercase tracking-widest text-[#2563EB]">
            Support Card
          </span>
          <p className="text-sm font-extrabold">{form.supportTitle}</p>
          <p className="text-xs text-neutral-300 leading-relaxed">
            {form.supportDescription}
          </p>
          <p className="text-xs font-mono text-[#2563EB] pt-1">
            {form.phoneDisplay}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 p-4 space-y-3 text-xs text-neutral-700">
          <div className="flex items-start gap-2.5">
            <Mail className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>{form.email}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>{form.address}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>{form.workingHours}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Megaphone className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span className="line-clamp-2">{form.announcementText}</span>
          </div>
          <div className="flex items-start gap-2.5">
            <Share2 className="h-4 w-4 text-[#2563EB] shrink-0 mt-0.5" />
            <span>4 social links configured</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AdminContactSettingsPage() {
  const { contactSettings, updateContactSettings } = useAdmin();
  const key = JSON.stringify(contactSettings);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-widest text-[#2563EB]">
            Storefront Content
          </span>
          <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
            Contact Us &amp; Store Details
          </h1>
        </div>
        <Link
          href="/contact"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-neutral-200 bg-white px-4 py-2 text-xs font-bold text-[#1E293B] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
        >
          <span>Preview Contact Us Page</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>

      <ContactSettingsForm
        key={key}
        initialSettings={contactSettings}
        onSave={updateContactSettings}
      />
    </div>
  );
}
