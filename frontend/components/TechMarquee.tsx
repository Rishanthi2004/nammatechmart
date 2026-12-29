"use client";

import Link from "next/link";
import { Cpu, Laptop, Monitor, Gamepad2, HardDrive, ShieldCheck } from "lucide-react";

const MARQUEE_ITEMS = [
  { label: "DELL LATITUDE", href: "/products?brand=Dell", icon: Laptop, pill: "bg-[#F7F4EA] border-[#E8DFD0] text-[#343D35] hover:bg-[#8FAE91] hover:border-[#8FAE91]", iconColor: "text-[#6E9070]" },
  { label: "HP ELITEBOOK", href: "/products?brand=HP", icon: Laptop, pill: "bg-[#8FAE91]/18 border-[#8FAE91]/50 text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955]", iconColor: "text-[#343D35]" },
  { label: "LENOVO THINKPAD", href: "/products?brand=Lenovo", icon: Laptop, pill: "bg-[#E8DFD0]/75 border-[#D8CBB8] text-[#343D35] hover:bg-[#773F4A] hover:border-[#773F4A]", iconColor: "text-[#773F4A]" },
  { label: "ASUS ZENBOOK", href: "/products?brand=ASUS", icon: Laptop, pill: "bg-[#F7F4EA] border-[#E8DFD0] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955]", iconColor: "text-[#C87955]" },
  { label: "RTX GAMING PCs", href: "/gaming-pcs", icon: Gamepad2, pill: "bg-[#8FAE91]/18 border-[#8FAE91]/50 text-[#343D35] hover:bg-[#8FAE91] hover:border-[#8FAE91]", iconColor: "text-[#6E9070]" },
  { label: "DESKTOP TOWERS", href: "/desktops", icon: Cpu, pill: "bg-[#E8DFD0]/75 border-[#D8CBB8] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955]", iconColor: "text-[#343D35]" },
  { label: "QHD MONITORS", href: "/products?category=Monitors", icon: Monitor, pill: "bg-[#F7F4EA] border-[#E8DFD0] text-[#343D35] hover:bg-[#773F4A] hover:border-[#773F4A]", iconColor: "text-[#773F4A]" },
  { label: "SSD & RAM", href: "/accessories", icon: HardDrive, pill: "bg-[#8FAE91]/18 border-[#8FAE91]/50 text-[#343D35] hover:bg-[#8FAE91] hover:border-[#8FAE91]", iconColor: "text-[#6E9070]" },
  { label: "6-MONTH WARRANTY", href: "/warranty-policy", icon: ShieldCheck, pill: "bg-[#E8DFD0]/75 border-[#D8CBB8] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955]", iconColor: "text-[#C87955]" },
];

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrapper overflow-hidden border-b border-[#E8DFD0] bg-white py-2.5 select-none">
      <div className="animate-marquee items-center gap-4">
        {repeated.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              key={`${item.label}-${index}`}
              href={item.href}
              className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider hover:text-white transition-all duration-300 shrink-0 ${item.pill}`}
            >
              <Icon className={`h-3.5 w-3.5 group-hover:text-white transition-colors ${item.iconColor}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
