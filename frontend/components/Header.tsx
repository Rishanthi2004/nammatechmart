"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X, MessageCircle } from "lucide-react";
import { SearchBar } from "./SearchBar";
import { useStorefront } from "./StorefrontProvider";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Products", href: "/products" },
  { label: "Offers", href: "/offers", badge: "Hot" },
  { label: "Laptops", href: "/laptops" },
  { label: "Desktop PCs", href: "/desktops" },
  { label: "Gaming PCs", href: "/gaming-pcs" },
  { label: "Accessories", href: "/accessories" },
  { label: "Contact Us", href: "/contact" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#D9E1EA] shadow-[0_1px_12px_rgba(0,0,0,0.03)]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Primary bar */}
        <div className="flex h-[72px] items-center justify-between gap-4 lg:gap-6">
          {/* Official Brand Logo */}
          <Link
            href="/"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label="NAMMA TECH MART Home"
          >
            <Image
              src="/images/namma-tech-mart-logo-cropped.png"
              alt="NAMMA TECH MART - Buy Smart. Save More"
              width={168}
              height={74}
              priority
              className="h-11 sm:h-12 w-auto object-contain"
            />
          </Link>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg">
            <SearchBar />
          </div>

          {/* Right Action Area */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <Link
              href="/products"
              className="hidden sm:inline-flex items-center justify-center rounded-lg border border-[#D9E1EA] px-3.5 py-2 text-xs font-semibold text-[#24364B] hover:border-[#24364B] hover:bg-[#F5F7FA] transition-colors"
            >
              All Products
            </Link>
            <a
              href={getGeneralWhatsAppHref()}
              onClick={() =>
                recordWhatsAppClick({
                  category: "General",
                  source: "header_button",
                })
              }
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#3478C8] px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-sm hover:bg-[#2862A8] transition-all"
              aria-label="Enquire on WhatsApp"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span className="hidden sm:inline">WhatsApp Enquiry</span>
              <span className="sm:hidden">Enquire</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center rounded-lg border border-[#D9E1EA] p-2 text-[#24364B] hover:bg-[#F5F7FA] transition-colors"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop Secondary Navigation Strip */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center justify-between border-t border-neutral-100 h-11"
        >
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className={`relative inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold transition-colors ${
                      isActive
                        ? "text-[#3478C8]"
                        : "text-[#24364B] hover:text-[#3478C8]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {link.badge && (
                      <span className="rounded bg-[#3478C8] px-1.5 py-0.5 text-[10px] font-bold uppercase leading-none text-white">
                        {link.badge}
                      </span>
                    )}
                    {isActive && (
                      <span className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-[#3478C8] rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="flex items-center gap-4 text-xs text-neutral-500">
            <Link
              href="/laptops?condition=Refurbished"
              className="hover:text-[#3478C8] font-medium transition-colors"
            >
              Certified Refurbished
            </Link>
            <span className="text-neutral-300">•</span>
            <Link
              href="/products?category=Monitors"
              className="hover:text-[#3478C8] font-medium transition-colors"
            >
              Monitors
            </Link>
            <span className="text-neutral-300">•</span>
            <Link
              href="/products?category=Computer+Components"
              className="hover:text-[#3478C8] font-medium transition-colors"
            >
              SSD &amp; RAM Upgrades
            </Link>
          </div>
        </nav>
      </div>

      {/* Mobile Search & Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#D9E1EA] bg-white px-4 pt-3 pb-5 space-y-4 shadow-lg">
          <div className="md:hidden">
            <SearchBar />
          </div>
          <nav aria-label="Mobile navigation" className="grid gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold transition-colors ${
                    isActive
                      ? "bg-[#3478C8]/10 text-[#3478C8]"
                      : "text-[#24364B] hover:bg-[#F5F7FA]"
                  }`}
                >
                  <span>{link.label}</span>
                  {link.badge && (
                    <span className="rounded bg-[#3478C8] px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-semibold text-[#24364B] hover:bg-[#F5F7FA] transition-colors"
            >
              All Products Catalogue
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
