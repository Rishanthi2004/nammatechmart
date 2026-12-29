import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Terms & Conditions",
};

export default function TermsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen py-10 sm:py-14">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="left" once>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-neutral-500 mb-4"
          >
            <Link href="/" className="hover:text-[#3B6486]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-neutral-400" />
            <span className="text-[#1E293B] font-semibold">
              Terms &amp; Conditions
            </span>
          </nav>
        </RevealOnScroll>

        <RevealOnScroll direction="right" delayMs={80} once>
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Terms &amp; Conditions
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600">
            Welcome to {SITE_CONFIG.brandName}. By browsing this catalogue, you
            agree to the following terms governing product listings and
            enquiries.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              1. Product Specifications &amp; Availability
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              All product specifications, condition grades (New, Refurbished,
              Second-hand), and stock badges are updated regularly. Exact unit
              availability and final configuration confirmation are provided by
              our team during your WhatsApp or in-store consultation.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              2. Enquiries &amp; Quotations
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              Quotation and pricing details shared on WhatsApp are based on
              current configuration and stock condition at the time of enquiry.
            </p>
          </section>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  );
}
