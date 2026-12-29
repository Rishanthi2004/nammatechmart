"use client";

import Link from "next/link";
import {
  Cpu,
  Laptop,
  Monitor,
  Gamepad2,
  HardDrive,
  ShieldCheck,
} from "lucide-react";

const MARQUEE_ITEMS = [
  { label: "DELL LATITUDE", href: "/products?brand=Dell", icon: Laptop },
  { label: "HP ELITEBOOK", href: "/products?brand=HP", icon: Laptop },
  { label: "LENOVO THINKPAD", href: "/products?brand=Lenovo", icon: Laptop },
  { label: "ASUS ZENBOOK", href: "/products?brand=ASUS", icon: Laptop },
  { label: "RTX GAMING PCs", href: "/gaming-pcs", icon: Gamepad2 },
  { label: "DESKTOP TOWERS", href: "/desktops", icon: Cpu },
  { label: "QHD MONITORS", href: "/products?category=Monitors", icon: Monitor },
  { label: "SSD & RAM", href: "/accessories", icon: HardDrive },
  { label: "6-MONTH WARRANTY", href: "/warranty-policy", icon: ShieldCheck },
];

export function TechMarquee() {
  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="marquee-wrapper overflow-hidden border-b border-neutral-200 bg-white py-2.5 select-none">
      <div className="animate-marquee items-center gap-6">
        {repeated.map((item, index) => {
          const Icon = item.icon;
          return (
            <Link
              key={`${item.label}-${index}`}
              href={item.href}
              className="group inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-[#F8FAFC] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#1E293B] hover:border-[#3B6486] hover:bg-[#3B6486] hover:text-white transition-all duration-300 shrink-0"
            >
              <Icon className="h-3.5 w-3.5 text-[#3B6486] group-hover:text-white transition-colors" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
