"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import {
  InteractiveCard,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

const EDITORIAL_CARDS = [
  {
    title: "Lightweight business laptops",
    href: "/laptops?condition=New",
    image: "/images/prod-asus-laptop.jpg",
    alt: "Lightweight business laptops",
  },
  {
    title: "Upgrade your workstation setup",
    href: "/desktops",
    image: "/images/prod-monitor.jpg",
    alt: "Upgrade your workstation setup with crisp monitors and desktops",
  },
  {
    title: "Discover certified refurbished deals",
    href: "/laptops?condition=Refurbished",
    image: "/images/refurbished-laptops.jpg",
    alt: "Discover certified refurbished business laptops",
  },
];

export function EditorialShowcaseStrip() {
  return (
    <section className="py-8 sm:py-12 bg-[#F4F5F7]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <StaggerGroup
          staggerSec={0.08}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5"
        >
          {EDITORIAL_CARDS.map((card, index) => (
            <StaggerItem
              key={card.title}
              direction={index === 0 ? "left" : index === 2 ? "right" : "up"}
            >
              <InteractiveCard className="rounded-xl" maxTilt={3.5}>
                <Link
                  href={card.href}
                  className="group relative block aspect-[4/3.8] sm:aspect-square w-full overflow-hidden rounded-xl bg-[#141619] shadow-md hover:shadow-[0_20px_42px_rgba(20, 22, 25,0.16)] transition-all duration-300"
                >
                  <Image
                    src={card.image}
                    alt={card.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-108"
                  />
                  <span aria-hidden="true" className="shine-sweep" />

                  {/* Subtle Bottom Gradient Overlay */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#101214]/90 via-[#101214]/20 to-transparent"
                  />

                  {/* Top-Right Hover Arrow */}
                  <span className="absolute top-3.5 right-3.5 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#141619] opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:bg-[#F29935] group-hover:text-white transition-all duration-300 shadow-sm">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>

                  {/* Bottom-Left 2-Line Editorial Caption */}
                  <div className="absolute inset-x-0 bottom-0 z-10 p-5 sm:p-6">
                    <h3 className="text-base sm:text-xl font-bold leading-snug text-white max-w-[85%] drop-shadow-xs group-hover:text-[#E4E6DA] transition-colors">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              </InteractiveCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
