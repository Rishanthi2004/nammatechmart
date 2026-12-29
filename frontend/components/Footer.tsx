"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Mail,
  MapPin,
  MessageCircle,
  Clock,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/config";
import { useStorefront } from "./StorefrontProvider";

function SocialIcon({ name }: { name: "instagram" | "facebook" | "youtube" | "linkedin" }) {
  switch (name) {
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
          <path d="m10 15 5-3-5-3v6Z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect width="4" height="12" x="2" y="9" />
          <circle cx="4" cy="4" r="2" />
        </svg>
      );
  }
}

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Offers", href: "/offers" },
  { label: "All Products", href: "/products" },
  { label: "Laptops", href: "/laptops" },
  { label: "Desktop PCs", href: "/desktops" },
  { label: "Gaming PCs", href: "/gaming-pcs" },
  { label: "Accessories", href: "/accessories" },
  { label: "Contact Us", href: "/contact" },
];

const CATEGORY_LINKS = [
  { label: "New Laptops", href: "/laptops?condition=New" },
  { label: "Refurbished Laptops", href: "/laptops?condition=Refurbished" },
  { label: "Second-hand Laptops", href: "/laptops?condition=Second-hand" },
  { label: "Desktop PCs", href: "/desktops" },
  { label: "Gaming PCs", href: "/gaming-pcs" },
  { label: "Monitors", href: "/products?category=Monitors" },
  { label: "Computer Components", href: "/products?category=Computer+Components" },
];

export function Footer() {
  const {
    contactSettings,
    getGeneralWhatsAppHref,
    whatsappDisplay,
    recordWhatsAppClick,
  } = useStorefront();

  return (
    <footer className="relative bg-[#DCE7DC] text-[#343D35] border-t border-[#8FAE91]/60">
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#8FAE91] via-[#C87955] to-[#773F4A]"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-9 sm:py-14">
        <div className="grid grid-cols-2 gap-7 sm:gap-10 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-1 space-y-3 sm:space-y-4">
            <Link
              href="/"
              className="inline-block rounded-xl bg-white border border-[#8FAE91]/60 px-3.5 py-2.5 shadow-xs"
            >
              <Image
                src="/images/namma-tech-mart-logo-cropped.png"
                alt="NAMMA TECH MART - Buy Smart. Save More"
                width={156}
                height={68}
                className="h-10 w-auto object-contain"
              />
            </Link>
            <p className="text-sm leading-relaxed text-[#343D35]/85">
              Your local shop for new, refurbished, and used laptops, desktops,
              and accessories.
            </p>
            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={contactSettings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8FAE91]/50 bg-[#F7F4EA] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955] hover:text-white transition-colors"
              >
                <SocialIcon name="instagram" />
              </a>
              <a
                href={contactSettings.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8FAE91]/50 bg-[#F7F4EA] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955] hover:text-white transition-colors"
              >
                <SocialIcon name="facebook" />
              </a>
              <a
                href={contactSettings.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8FAE91]/50 bg-[#F7F4EA] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955] hover:text-white transition-colors"
              >
                <SocialIcon name="youtube" />
              </a>
              <a
                href={contactSettings.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#8FAE91]/50 bg-[#F7F4EA] text-[#343D35] hover:bg-[#C87955] hover:border-[#C87955] hover:text-white transition-colors"
              >
                <SocialIcon name="linkedin" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#343D35] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-[#343D35]/85 hover:text-[#773F4A] transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#343D35] mb-4">
              Product Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {CATEGORY_LINKS.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-[#343D35]/85 hover:text-[#773F4A] transition-colors font-medium"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="col-span-2 sm:col-span-1">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#343D35] mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3.5 text-sm text-[#343D35]/85">
              <li>
                <a
                  href={getGeneralWhatsAppHref()}
                  onClick={() =>
                    recordWhatsAppClick({
                      category: "General",
                      source: "footer",
                    })
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 hover:text-[#773F4A] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#C87955] shrink-0 mt-0.5" />
                  <span>
                    <strong className="block text-[#343D35] font-semibold">
                      WhatsApp Enquiry
                    </strong>
                    {whatsappDisplay}
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${contactSettings.email}`}
                  className="flex items-start gap-2.5 hover:text-[#773F4A] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#773F4A] shrink-0 mt-0.5" />
                  <span>{contactSettings.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#C87955] shrink-0 mt-0.5" />
                <span>{contactSettings.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="h-4 w-4 text-[#343D35] shrink-0 mt-0.5" />
                <span>{contactSettings.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Policies & Copyright */}
        <div className="mt-12 pt-7 border-t border-[#8FAE91]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#343D35]/80">
          <p>
            &copy; 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-[#773F4A] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-and-conditions"
              className="hover:text-[#773F4A] transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <Link
              href="/warranty-policy"
              className="hover:text-[#773F4A] transition-colors"
            >
              Return / Warranty Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
