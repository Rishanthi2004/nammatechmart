"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  MessageCircle,
  Cpu,
  Laptop,
  Monitor,
  Gamepad2,
} from "lucide-react";
import { InteractiveCard } from "./MotionPrimitives";
import { useStorefront } from "./StorefrontProvider";

const HERO_THEMES = [
  {
    eyebrow: "BUY SMART. SAVE MORE.",
    word: "Technology",
    subtitle: "New • Refurbished • Second-hand",
  },
  {
    eyebrow: "40-POINT TESTED.",
    word: "Laptop",
    subtitle: "Dell • HP • Lenovo • ASUS",
  },
  {
    eyebrow: "CUSTOM PERFORMANCE.",
    word: "Gaming PC",
    subtitle: "RTX Gaming & Workstation Rigs",
  },
  {
    eyebrow: "DIRECT WHATSAPP.",
    word: "Workstation",
    subtitle: "Monitors • SSDs • Accessories",
  },
] as const;

const STATIC_WORDS = ["Find", "the", "Right"];

export function HeroSection() {
  const [themeIndex, setThemeIndex] = useState(0);
  const { getGeneralWhatsAppHref, recordWhatsAppClick } = useStorefront();

  useEffect(() => {
    const timer = setInterval(() => {
      setThemeIndex((prev) => (prev === HERO_THEMES.length - 1 ? 0 : prev + 1));
    }, 2400);
    return () => clearInterval(timer);
  }, []);

  const currentTheme = HERO_THEMES[themeIndex];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-[#F8FAFC] to-[#F1F5F9] border-b border-neutral-200/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[#3B6486]/15 blur-3xl animate-aurora"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-sky-400/15 blur-3xl animate-float-gentle"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
          {/* Left Copy Column */}
          <div className="lg:col-span-6 space-y-3.5 sm:space-y-5">
            <p
              key={`eyebrow-${currentTheme.eyebrow}`}
              className="text-[11px] sm:text-xs font-extrabold uppercase tracking-[0.2em] text-[#3B6486] animate-word-spring"
            >
              {currentTheme.eyebrow}
            </p>

            <h1 className="text-[28px] sm:text-4xl lg:text-[50px] font-extrabold leading-[1.12] tracking-tight text-[#1E293B]">
              {STATIC_WORDS.map((word, idx) => (
                <span
                  key={word}
                  style={{ animationDelay: `${idx * 90}ms` }}
                  className="inline-block mr-2 sm:mr-2.5 animate-fade-up"
                >
                  {word}
                </span>
              ))}
              <span
                key={`word-${currentTheme.word}`}
                className="relative inline-block mr-2 sm:mr-2.5 text-gradient-flow animate-word-spring"
              >
                {currentTheme.word}
                <span
                  aria-hidden="true"
                  className="absolute left-0 right-0 -bottom-1 h-1 rounded-full bg-gradient-to-r from-[#3B6486] to-sky-400 opacity-60"
                />
              </span>
              <span
                style={{ animationDelay: "270ms" }}
                className="inline-block mr-2 sm:mr-2.5 animate-fade-up"
              >
                for
              </span>
              <span
                style={{ animationDelay: "360ms" }}
                className="inline-block animate-fade-up"
              >
                You.
              </span>
            </h1>

            <p
              key={`sub-${currentTheme.word}`}
              className="max-w-lg text-sm sm:text-lg leading-relaxed text-neutral-600 animate-card-pop"
            >
              {currentTheme.subtitle}
            </p>

            <div className="flex items-center gap-1.5">
              {HERO_THEMES.map((item, idx) => (
                <button
                  key={item.word}
                  type="button"
                  onClick={() => setThemeIndex(idx)}
                  aria-label={`Highlight ${item.word}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === themeIndex
                      ? "w-7 bg-[#3B6486]"
                      : "w-2 bg-neutral-300 hover:bg-neutral-400"
                  }`}
                />
              ))}
            </div>

            {/* Primary & Secondary CTAs */}
            <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3 pt-0.5">
              <Link
                href="/products"
                className="btn-shimmer group inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl bg-[#3B6486] px-4 sm:px-6 py-3 sm:py-3.5 text-xs sm:text-sm font-bold text-white shadow-lg shadow-[#3B6486]/25 hover:bg-[#2D4F6C] hover:-translate-y-0.5 active:scale-95 transition-all"
              >
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={getGeneralWhatsAppHref()}
                onClick={() =>
                  recordWhatsAppClick({
                    category: "General",
                    source: "hero_cta",
                  })
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-xl border-2 border-[#1E293B] bg-white px-3.5 sm:px-6 py-2.5 sm:py-3.5 text-xs sm:text-sm font-bold text-[#1E293B] hover:bg-[#1E293B] hover:text-white active:scale-95 transition-all"
              >
                <MessageCircle className="h-4 w-4 text-[#3B6486] shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>

            {/* Quick Category Chips (scrollable single row on mobile) */}
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pt-0.5">
              <Link
                href="/laptops"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] transition-all"
              >
                <Laptop className="h-3.5 w-3.5 text-[#3B6486]" />
                <span>Laptops</span>
              </Link>
              <Link
                href="/desktops"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] transition-all"
              >
                <Cpu className="h-3.5 w-3.5 text-[#3B6486]" />
                <span>Desktops</span>
              </Link>
              <Link
                href="/gaming-pcs"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] transition-all"
              >
                <Gamepad2 className="h-3.5 w-3.5 text-[#3B6486]" />
                <span>Gaming PCs</span>
              </Link>
              <Link
                href="/products?category=Monitors"
                className="shrink-0 inline-flex items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#3B6486] hover:text-[#3B6486] transition-all"
              >
                <Monitor className="h-3.5 w-3.5 text-[#3B6486]" />
                <span>Monitors</span>
              </Link>
            </div>
          </div>

          {/* Right Interactive 3-Tile Studio Showcase (compact 2-col row on mobile) */}
          <div className="lg:col-span-6 animate-fade-up">
            <div className="grid grid-cols-12 gap-2.5 sm:gap-4">
              <InteractiveCard
                className="col-span-6 sm:col-span-7 rounded-2xl animate-float-gentle"
                maxTilt={6}
              >
                <Link
                  href="/laptops"
                  className="group relative block h-full min-h-[150px] sm:min-h-[260px] overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md hover:border-[#3B6486]/70 transition-all"
                >
                  <div className="relative h-full min-h-[150px] sm:min-h-[260px] w-full bg-[#F8FAFC]">
                    <Image
                      src="/images/prod-asus-laptop.jpg"
                      alt="New and certified refurbished laptops"
                      fill
                      priority
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 30vw"
                      className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <span aria-hidden="true" className="shine-sweep" />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E293B]/95 via-[#1E293B]/60 to-transparent p-2.5 sm:p-4 text-white">
                      <span className="inline-block rounded bg-[#3B6486] px-1.5 sm:px-2 py-0.5 text-[9px] sm:text-[10px] font-bold uppercase tracking-wider">
                        Laptops
                      </span>
                      <p className="mt-1 text-xs sm:text-sm font-bold flex items-center justify-between">
                        <span className="truncate">New &amp; Refurbished</span>
                        <ArrowRight className="hidden sm:block h-4 w-4 text-[#93B8D4] transition-transform group-hover:translate-x-1" />
                      </p>
                    </div>
                  </div>
                </Link>
              </InteractiveCard>

              <div className="col-span-6 sm:col-span-5 grid grid-cols-1 gap-2.5 sm:gap-4">
                <InteractiveCard className="rounded-2xl animate-float-delayed" maxTilt={6.5}>
                  <Link
                    href="/gaming-pcs"
                    className="group relative block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md hover:border-[#3B6486]/70 transition-all"
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[4/3] w-full bg-[#F8FAFC]">
                      <Image
                        src="/images/prod-gaming-pc.jpg"
                        alt="Custom RTX Gaming PCs"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="shine-sweep" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E293B]/95 via-[#1E293B]/55 to-transparent p-2 sm:p-3 text-white">
                        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider text-[#93B8D4]">
                          Custom Rigs
                        </span>
                        <p className="text-xs sm:text-sm font-bold">
                          Gaming PCs
                        </p>
                      </div>
                    </div>
                  </Link>
                </InteractiveCard>

                <InteractiveCard className="rounded-2xl animate-float-gentle" maxTilt={6.5}>
                  <Link
                    href="/products?category=Monitors"
                    className="group relative block overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-md hover:border-[#3B6486]/70 transition-all"
                  >
                    <div className="relative aspect-[16/9] sm:aspect-[4/3] w-full bg-[#F8FAFC]">
                      <Image
                        src="/images/prod-monitor.jpg"
                        alt="QHD Monitors and Accessories"
                        fill
                        sizes="(max-width: 1024px) 50vw, 20vw"
                        className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                      />
                      <span aria-hidden="true" className="shine-sweep" />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1E293B]/95 via-[#1E293B]/55 to-transparent p-2 sm:p-3 text-white">
                        <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-wider text-[#93B8D4]">
                          Displays
                        </span>
                        <p className="text-xs sm:text-sm font-bold">
                          Monitors &amp; Gear
                        </p>
                      </div>
                    </div>
                  </Link>
                </InteractiveCard>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
