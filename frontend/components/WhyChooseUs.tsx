"use client";

import Image from "next/image";
import { ShieldCheck, Layers, FileCheck2, MessageCircle } from "lucide-react";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Quality Checked Products",
    description: "Every device is tested by technicians before listing.",
    bgImage: "/images/prod-dell-latitude.jpg",
    overlay: "from-[#E0F2FE]/92 via-[#BAE6FD]/78 to-[#3B6486]/35",
    borderClass: "border-[#3B6486]/40 hover:border-[#3B6486]",
    iconClass: "bg-[#3B6486] text-white",
  },
  {
    icon: Layers,
    title: "New & Refurbished Options",
    description: "Factory-new, certified refurbished & pre-owned hardware.",
    bgImage: "/images/refurbished-laptops.jpg",
    overlay: "from-[#EFF6FF]/92 via-[#DBEAFE]/78 to-[#3B82F6]/30",
    borderClass: "border-blue-300/70 hover:border-blue-500",
    iconClass: "bg-blue-600 text-white",
  },
  {
    icon: FileCheck2,
    title: "Transparent Product Info",
    description: "Exact specs, condition grade & warranty listed clearly.",
    bgImage: "/images/prod-monitor.jpg",
    overlay: "from-[#ECFDF5]/92 via-[#D1FAE5]/78 to-[#10B981]/30",
    borderClass: "border-emerald-300/70 hover:border-emerald-500",
    iconClass: "bg-emerald-600 text-white",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp Support",
    description: "Fast answers & live stock photos from our team.",
    bgImage: "/images/prod-keyboard-mouse.jpg",
    overlay: "from-[#F5F3FF]/92 via-[#EDE9FE]/78 to-[#8B5CF6]/30",
    borderClass: "border-violet-300/70 hover:border-violet-500",
    iconClass: "bg-violet-600 text-white",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-16 bg-gradient-to-b from-white via-[#F8FAFC] to-[#EFF6FF] border-y border-neutral-200/80">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="left">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-11">
            <span className="inline-block rounded-full bg-[#3B6486] px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
              Our Promise
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
              Why Choose Us?
            </h2>
          </div>
        </RevealOnScroll>

        <StaggerGroup
          staggerSec={0.08}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <StaggerItem
                key={feature.title}
                direction={index % 2 === 0 ? "left" : "right"}
                className="h-full"
              >
                <InteractiveCard className="h-full rounded-2xl" maxTilt={5}>
                  <div
                    className={`group relative h-full min-h-[155px] sm:min-h-[215px] overflow-hidden rounded-2xl border-2 bg-white p-3.5 sm:p-6 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_rgba(30,41,59,0.12)] ${feature.borderClass}`}
                  >
                    <Image
                      src={feature.bgImage}
                      alt={feature.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
                    />
                    <span aria-hidden="true" className="shine-sweep" />
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-br ${feature.overlay} transition-opacity duration-300`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-xl shadow-md mb-2.5 sm:mb-4 transition-transform duration-300 group-hover:scale-110 ${feature.iconClass}`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <h3 className="text-xs sm:text-lg font-black text-[#1E293B] leading-snug">
                        {feature.title}
                      </h3>
                      <p className="hidden sm:block mt-2 text-xs sm:text-sm font-semibold leading-relaxed text-neutral-700">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </InteractiveCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
