"use client";

import Link from "next/link";
import { MessageCircle, ShieldCheck, Tag } from "lucide-react";
import { useStorefront } from "./StorefrontProvider";

export function AnnouncementBar() {
  const {
    contactSettings,
    getGeneralWhatsAppHref,
    whatsappDisplay,
    recordWhatsAppClick,
  } = useStorefront();

  return (
    <div className="bg-[#EAF3FC] text-[#24364B] text-xs sm:text-[13px] border-b border-[#D9E1EA]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 truncate">
          <Link
            href="/offers"
            className="inline-flex items-center gap-1 rounded-full bg-[#3478C8] px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-white shrink-0 hover:bg-[#2862A8] transition-colors"
          >
            <Tag className="h-3 w-3" />
            <span>Special Offers</span>
          </Link>
          <ShieldCheck className="hidden sm:block h-3.5 w-3.5 text-[#3478C8] shrink-0" />
          <p className="truncate text-[#24364B] font-medium">
            {contactSettings.announcementText}
          </p>
        </div>
        <div className="hidden md:flex items-center gap-4 shrink-0 text-[#24364B]/80">
          <Link
            href="/offers"
            className="text-xs font-bold uppercase tracking-wide text-[#3478C8] hover:text-[#2862A8] transition-colors"
          >
            See Offers &rarr;
          </Link>
          <span className="text-[#D9E1EA]">|</span>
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
            className="inline-flex items-center gap-1.5 text-[#3478C8] hover:text-[#2862A8] font-bold transition-colors"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp: {whatsappDisplay}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
