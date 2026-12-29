"use client";

import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { useAdmin } from "./AdminContext";

export function ToastContainer() {
  const { toasts, dismissToast } = useAdmin();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 max-w-sm w-full px-4 sm:px-0 pointer-events-none"
    >
      {toasts.map((toast) => {
        const Icon =
          toast.type === "success"
            ? CheckCircle2
            : toast.type === "error"
            ? AlertCircle
            : Info;
        const accentClass =
          toast.type === "success"
            ? "border-emerald-500 bg-white text-[#1E293B]"
            : toast.type === "error"
            ? "border-red-500 bg-white text-[#1E293B]"
            : "border-[#3B6486] bg-white text-[#1E293B]";
        const iconColor =
          toast.type === "success"
            ? "text-emerald-600"
            : toast.type === "error"
            ? "text-red-600"
            : "text-[#3B6486]";

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border-l-4 p-3.5 shadow-xl border border-neutral-200 animate-card-pop ${accentClass}`}
          >
            <Icon className={`h-5 w-5 shrink-0 mt-0.5 ${iconColor}`} />
            <p className="flex-1 text-xs sm:text-sm font-semibold">
              {toast.message}
            </p>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="rounded p-0.5 text-neutral-400 hover:text-[#1E293B] transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
