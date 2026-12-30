"use client";

import Link from "next/link";
import { MessageCircle, ShieldCheck, Flame } from "lucide-react";
import { useStorefront } from "./StorefrontProvider";

export function AnnouncementBar() {
  const {
    contactSettings,
    getGeneralWhatsAppHref,
    whatsappDisplay,
    recordWhatsAppClick,
  } = useStorefront();

  return (
    <div className="bg-[#141619] text-white text-xs sm:text-[13px] border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 truncate">
          <Link
            href="/offers"
            className="inline-flex items-center gap-1 rounded-full bg-[#D99B38] px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-white shrink-0 hover:bg-[#BD8122] transition-colors"
          >
            <Flame className="h-3 w-3" />
            <span>Offers Live</span>
          </Link>
          <ShieldCheck className="hidden sm:block h-3.5 w-3.5 text-[#D99B38] shrink-0" />
          <p className="truncate text-white/95 font-semibold">
            {contactSettings.announcementText}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 shrink-0 text-white/80">
          <Link
            href="/offers"
            className="text-xs font-extrabold uppercase tracking-wide text-[#D4D7C5] hover:text-white transition-colors"
          >
            View Deals &rarr;
          </Link>
          <span className="text-white/40">|</span>
          <a
            href={getGeneralWhatsAppHref()}
            onClick={() =>
              recordWhatsAppClick({
                category: "General",
                source: "announcement_bar",
              })
            }
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#D99B38] hover:text-[#93B8D4] font-bold transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp: {whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
