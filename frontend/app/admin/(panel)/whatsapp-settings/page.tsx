"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, MessageCircle } from "lucide-react";
import { useAdmin } from "@/components/admin/AdminContext";

const TEMPLATE_TOKENS = [
  "[Product Name]",
  "[SKU]",
  "[Condition]",
  "[Product URL]",
];

export default function AdminWhatsAppSettingsPage() {
  const { whatsappSettings, updateWhatsAppSettings } = useAdmin();

  const [countryCode, setCountryCode] = useState(whatsappSettings.countryCode);
  const [businessNumber, setBusinessNumber] = useState(
    whatsappSettings.businessNumber
  );
  const [defaultMessage, setDefaultMessage] = useState(
    whatsappSettings.defaultMessage
  );
  const [productTemplate, setProductTemplate] = useState(
    whatsappSettings.productTemplate
  );
  const [buttonText, setButtonText] = useState(whatsappSettings.buttonText);

  const previewMessage = useMemo(() => {
    return productTemplate
      .replace(/\[Product Name\]/g, "Dell Latitude 5430 Business Laptop")
      .replace(/\[SKU\]/g, "NTM-DEL-5430-RF")
      .replace(/\[Condition\]/g, "Refurbished")
      .replace(
        /\[Product URL\]/g,
        "https://nammatechmart.com/product/dell-latitude-5430-i5-12th"
      );
  }, [productTemplate]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateWhatsAppSettings({
      countryCode: countryCode.replace(/\D/g, "") || "91",
      businessNumber: businessNumber.trim(),
      defaultMessage,
      productTemplate,
      buttonText: buttonText.trim() || "Enquire on WhatsApp",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <span className="text-xs font-extrabold uppercase tracking-widest text-[#3B6486]">
          Integrations
        </span>
        <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
          WhatsApp Settings
        </h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Country Code
              </label>
              <input
                type="text"
                required
                value={countryCode}
                onChange={(e) => setCountryCode(e.target.value)}
                placeholder="91"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 font-mono text-sm font-bold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
                Business WhatsApp Number
              </label>
              <input
                type="text"
                required
                value={businessNumber}
                onChange={(e) => setBusinessNumber(e.target.value)}
                placeholder="98XXXXXXXX"
                className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 font-mono text-sm font-bold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              WhatsApp Button Text
            </label>
            <input
              type="text"
              required
              value={buttonText}
              onChange={(e) => setButtonText(e.target.value)}
              className="w-full h-10 rounded-xl border border-neutral-200 bg-[#F8FAFC] px-3.5 text-sm font-semibold text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5">
              Default General Enquiry Message
            </label>
            <textarea
              rows={4}
              value={defaultMessage}
              onChange={(e) => setDefaultMessage(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-500">
                Product Enquiry Message Template
              </label>
              <div className="flex flex-wrap gap-1.5">
                {TEMPLATE_TOKENS.map((token) => (
                  <button
                    key={token}
                    type="button"
                    onClick={() =>
                      setProductTemplate((prev) => `${prev} ${token}`)
                    }
                    className="rounded-md bg-[#F8FAFC] border border-neutral-200 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] cursor-pointer"
                  >
                    + {token}
                  </button>
                ))}
              </div>
            </div>
            <textarea
              rows={7}
              value={productTemplate}
              onChange={(e) => setProductTemplate(e.target.value)}
              className="w-full rounded-xl border border-neutral-200 bg-[#F8FAFC] p-3.5 font-mono text-xs sm:text-sm text-[#1E293B] focus:border-[#3B6486] focus:bg-white focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-6 py-3 text-sm font-bold text-white shadow-md hover:bg-[#2D4F6C] transition-colors cursor-pointer"
          >
            <CheckCircle2 className="h-4 w-4" />
            <span>Save WhatsApp Configuration</span>
          </button>
        </form>

        {/* Live Outgoing Preview */}
        <div className="lg:col-span-5 rounded-2xl border border-neutral-200 bg-white p-5 sm:p-6 shadow-xs space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-3">
            <MessageCircle className="h-4 w-4 text-[#3B6486]" />
            <h2 className="text-base font-extrabold text-[#1E293B]">
              Live WhatsApp Link Preview
            </h2>
          </div>

          <div className="rounded-xl bg-[#F8FAFC] border border-neutral-200 p-3 text-xs font-mono text-neutral-600 break-all">
            https://wa.me/{countryCode.replace(/\D/g, "") || "91"}
            {businessNumber.replace(/\s+/g, "")}
          </div>

          <div className="rounded-2xl bg-[#1E293B] p-5 text-white space-y-3">
            <span className="inline-block rounded-full bg-[#3B6486] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
              Sample Customer Message
            </span>
            <pre className="whitespace-pre-wrap font-sans text-xs sm:text-sm leading-relaxed text-neutral-100">
              {previewMessage}
            </pre>
          </div>

          <div className="pt-1">
            <p className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2">
              Button Preview
            </p>
            <span className="inline-flex items-center gap-2 rounded-xl bg-[#3B6486] px-5 py-3 text-sm font-bold text-white shadow-sm">
              <MessageCircle className="h-4 w-4" />
              <span>{buttonText}</span>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
