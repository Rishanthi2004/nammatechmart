"use client";

import Link from "next/link";
import { Cpu, Laptop, Monitor, Gamepad2, HardDrive, ShieldCheck } from "lucide-react";

const MARQUEE_ITEMS = [
  { label: "DELL LATITUDE", href: "/products?brand=Dell", icon: Laptop, pill: "bg-[#E8F1FF] border-[#C6DAFC] text-[#1E293B] hover:bg-[#3478DB] hover:border-[#3478DB]", iconColor: "text-[#3478DB]" },
  { label: "HP ELITEBOOK", href: "/products?brand=HP", icon: Laptop, pill: "bg-[#E7F7F0] border-[#BCEAD5] text-[#1E293B] hover:bg-[#059669] hover:border-[#059669]", iconColor: "text-[#059669]" },
  { label: "LENOVO THINKPAD", href: "/products?brand=Lenovo", icon: Laptop, pill: "bg-[#F2EAFE] border-[#DDD6FE] text-[#1E293B] hover:bg-[#7C3AED] hover:border-[#7C3AED]", iconColor: "text-[#7C3AED]" },
  { label: "ASUS ZENBOOK", href: "/products?brand=ASUS", icon: Laptop, pill: "bg-[#FFF0E5] border-[#FED7AA] text-[#1E293B] hover:bg-[#EA580C] hover:border-[#EA580C]", iconColor: "text-[#EA580C]" },
  { label: "RTX GAMING PCs", href: "/gaming-pcs", icon: Gamepad2, pill: "bg-[#FFE8ED] border-[#FECDD3] text-[#1E293B] hover:bg-[#E11D48] hover:border-[#E11D48]", iconColor: "text-[#E11D48]" },
  { label: "DESKTOP TOWERS", href: "/desktops", icon: Cpu, pill: "bg-[#E8F1FF] border-[#C6DAFC] text-[#1E293B] hover:bg-[#3478DB] hover:border-[#3478DB]", iconColor: "text-[#3478DB]" },
  { label: "QHD MONITORS", href: "/products?category=Monitors", icon: Monitor, pill: "bg-[#FFF4D9] border-[#FDE68A] text-[#1E293B] hover:bg-[#D97706] hover:border-[#D97706]", iconColor: "text-[#D97706]" },
  { label: "SSD & RAM", href: "/accessories", icon: HardDrive, pill: "bg-[#F2EAFE] border-[#DDD6FE] text-[#1E293B] hover:bg-[#7C3AED] hover:border-[#7C3AED]", iconColor: "text-[#7C3AED]" },
  { label: "6-MONTH WARRANTY", href: "/warranty-policy", icon: ShieldCheck, pill: "bg-[#E7F7F0] border-[#BCEAD5] text-[#1E293B] hover:bg-[#059669] hover:border-[#059669]", iconColor: "text-[#059669]" },
];

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrapper overflow-hidden border-b border-[#E2E8F0] bg-white py-2.5 select-none">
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
