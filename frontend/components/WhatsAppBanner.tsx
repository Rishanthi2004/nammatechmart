"use client";

import { MessageCircle, ArrowRight } from "lucide-react";
import { RevealOnScroll } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

export function WhatsAppBanner() {
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <section className="py-7 sm:py-12 bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          <div className="group relative overflow-hidden rounded-2xl sm:rounded-3xl bg-[#16181B] px-5 py-7 sm:px-12 sm:py-12 text-white shadow-xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#6D7257]/25 blur-2xl transition-transform duration-700 group-hover:scale-125"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 top-0 bottom-0 w-2 bg-[#6D7257]"
            />

            <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <RevealOnScroll direction="left" className="max-w-xl space-y-2">
                <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#D4D7C5]">
                  Direct Support
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                  Looking for the Right Computer?
                </h2>
                <p className="text-sm sm:text-base text-neutral-300">
                  Our team is ready to help you find the right product.
                </p>
              </RevealOnScroll>

              <RevealOnScroll direction="right" delayMs={80} className="shrink-0">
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
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#6D7257] px-7 py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-[#6D7257]/25 hover:bg-[#565A44] hover:-translate-y-0.5 active:scale-95 transition-all"
                >
                  <MessageCircle className="h-5 w-5" />
                  <span>Chat With Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </RevealOnScroll>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
