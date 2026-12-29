import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Return / Warranty Policy",
};

export default function WarrantyPolicyPage() {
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
              Return / Warranty Policy
            </span>
          </nav>
        </RevealOnScroll>

        <RevealOnScroll direction="right" delayMs={80} once>
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Return &amp; Warranty Policy
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600">
            At {SITE_CONFIG.brandName}, every product undergoes thorough hardware
            validation prior to handover.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              1. Warranty Coverage by Condition
            </h2>
            <ul className="list-disc pl-5 space-y-1.5 text-sm text-neutral-600">
              <li>
                <strong>New Products:</strong> Covered by official manufacturer
                warranty as specified on each product page.
              </li>
              <li>
                <strong>Refurbished Laptops &amp; Desktops:</strong> Backed by
                6 months {SITE_CONFIG.brandName} hardware warranty covering
                internal core components.
              </li>
              <li>
                <strong>Second-hand Systems:</strong> Covered by a 3-month
                testing warranty against hardware defects.
              </li>
            </ul>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              2. Exclusions &amp; Support
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              Physical damage, liquid spills, unauthorized tampering, or
              software-related OS corruption are not covered under hardware
              warranty. Contact our support team on WhatsApp or at{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#3B6486] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>{" "}
              with your SKU and invoice details for fast assistance.
            </p>
          </section>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  );
}
