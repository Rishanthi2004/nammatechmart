"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function WhatsAppBanner() {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <section className="overflow-x-clip py-8 sm:py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-br from-[#E8F1FF] via-[#F2F7FF] to-[#E7F7F0] border border-[#C6DAFC] px-5 py-8 sm:px-12 sm:py-12 text-[#1E293B] shadow-sm">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#3478DB]/15 blur-2xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-1.5 bg-gradient-to-b from-[#3478DB] to-[#10B981]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <RevealOnScroll direction="left" className="max-w-xl space-y-1.5">
              <span className="inline-block rounded-full bg-white border border-[#C6DAFC] px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#3478DB]">
                Need Help?
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1E293B]">
                Looking for the Right Computer?
              </h2>
              <p className="text-sm sm:text-base text-slate-600">
                Talk to our team for honest advice and today&apos;s best price.
              </p>
            </RevealOnScroll>

            <RevealOnScroll direction="right" delayMs={100} className="shrink-0">
              <a
                href={getGeneralWhatsAppHref()}
                onClick={() =>
                  recordWhatsAppClick({
                    category: "General",
                    source: "whatsapp_banner",
                  })
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#3478DB] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-md shadow-[#3478DB]/25 hover:bg-[#2663BE] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Contact Us</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </RevealOnScroll>
          </div>
        </div>
      </div>
    </section>
  );
}
