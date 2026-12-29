"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Package,
  PlusSquare,
  FolderTree,
  Boxes,
  IndianRupee,
  Image as ImageIcon,
  Tag,
  MessageCircle,
  PhoneCall,
  BarChart3,
  Users,
  LogOut,
  X,
} from "lucide-react";
import { useAdmin } from "./AdminContext";

export const ADMIN_NAV_ITEMS = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package },
  { label: "Add Product", href: "/admin/products/add", icon: PlusSquare },
  { label: "Categories", href: "/admin/categories", icon: FolderTree },
  { label: "Inventory", href: "/admin/inventory", icon: Boxes },
  { label: "Price Management", href: "/admin/prices", icon: IndianRupee },
  { label: "Offer Management", href: "/admin/offers", icon: Tag },
  { label: "Banners", href: "/admin/banners", icon: ImageIcon },
  {
    label: "WhatsApp Settings",
    href: "/admin/whatsapp-settings",
    icon: MessageCircle,
  },
  {
    label: "Contact Us Page",
    href: "/admin/contact-settings",
    icon: PhoneCall,
  },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Admin Users", href: "/admin/users", icon: Users },
];

interface AdminSidebarProps {
  mobileOpen: boolean;
  onCloseMobile: () => void;
}

export function AdminSidebar({ mobileOpen, onCloseMobile }: AdminSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const { logoutDemo } = useAdmin();

  const handleLogout = () => {
    logoutDemo();
    onCloseMobile();
    router.push("/admin/login");
  };

  const navContent = (
    <div className="flex h-full flex-col bg-[#1E293B] text-neutral-200">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
        <Link
          href="/admin/dashboard"
          onClick={onCloseMobile}
          className="inline-flex items-center gap-2 rounded-lg bg-white px-2.5 py-1 shadow-sm"
        >
          <Image
            src="/images/namma-tech-mart-logo-cropped.png"
            alt="NAMMA TECH MART Admin"
            width={108}
            height={46}
            className="h-7 w-auto object-contain"
          />
        </Link>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label="Close sidebar"
          className="lg:hidden rounded-lg p-1 text-neutral-400 hover:bg-white/10 hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="px-4 pt-3 pb-1.5">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#2563EB]">
          Admin Console
        </span>
      </div>

      {/* Navigation Links */}
      <nav aria-label="Admin sidebar" className="flex-1 overflow-y-auto px-3 pb-4 space-y-1">
        {ADMIN_NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isExactProducts =
            item.href === "/admin/products" && pathname === "/admin/products";
          const isActive =
            item.href === "/admin/products"
              ? isExactProducts
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onCloseMobile}
              className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-semibold transition-all ${
                isActive
                  ? "bg-[#2563EB] text-white shadow-sm shadow-[#2563EB]/20"
                  : "text-neutral-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-neutral-400 group-hover:text-[#2563EB]"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* Bottom Logout Action */}
      <div className="border-t border-white/10 p-2.5">
        <button
          type="button"
          onClick={handleLogout}
          className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-[13px] font-semibold text-neutral-300 hover:bg-red-500/15 hover:text-red-300 transition-colors cursor-pointer"
        >
          <LogOut className="h-4 w-4 shrink-0" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed Charcoal Sidebar */}
      <aside className="hidden lg:block w-56 shrink-0 border-r border-neutral-200 bg-[#1E293B]">
        <div className="sticky top-0 h-screen">{navContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation"
          className="fixed inset-0 z-50 lg:hidden flex"
        >
          <div
            className="fixed inset-0 bg-black/55 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative z-10 w-72 max-w-[85vw] h-full shadow-2xl">
            {navContent}
          </div>
        </div>
      )}
    </>
  );
}
