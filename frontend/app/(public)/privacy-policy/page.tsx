import Link from "next/link";
import type { Metadata } from "next";
import { ChevronRight } from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export const metadata: Metadata = {
  title: "Privacy Policy",
};

export default function PrivacyPolicyPage() {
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
            <span className="text-[#1E293B] font-semibold">Privacy Policy</span>
          </nav>
        </RevealOnScroll>

        <RevealOnScroll direction="right" delayMs={80} once>
          <article className="rounded-2xl border border-neutral-200 bg-white p-6 sm:p-10 space-y-6 shadow-xs">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1E293B]">
            Privacy Policy
          </h1>
          <p className="text-sm leading-relaxed text-neutral-600">
            {SITE_CONFIG.brandName} respects your privacy. This public product
            catalogue does not collect payment card details or require account
            registration to browse available hardware.
          </p>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              1. Information You Share via WhatsApp or Email
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              When you initiate a product enquiry on WhatsApp or via email, any
              contact details and hardware preferences you share are used solely
              to answer your enquiry, verify stock availability, and provide
              customer support.
            </p>
          </section>
          <section className="space-y-2">
            <h2 className="text-lg font-bold text-[#1E293B]">
              2. Data Protection &amp; Updates
            </h2>
            <p className="text-sm leading-relaxed text-neutral-600">
              We never sell or rent customer contact information to third
              parties. For privacy questions, contact{" "}
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="font-semibold text-[#3B6486] hover:underline"
              >
                {SITE_CONFIG.email}
              </a>
              .
            </p>
          </section>
          </article>
        </RevealOnScroll>
      </div>
    </div>
  );
}
