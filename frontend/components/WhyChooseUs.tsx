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
    title: "Tested Before Sale",
    tagline: "Checked for speed & battery",
    bgImage: "/images/prod-dell-latitude.jpg",
    overlay: "from-white/95 via-[#F8FAFC]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-[#3B6486] text-white",
  },
  {
    icon: Layers,
    title: "New & Used Options",
    tagline: "Choices for every budget",
    bgImage: "/images/refurbished-laptops.jpg",
    overlay: "from-white/95 via-[#F1F5F9]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-[#1E293B] text-white",
  },
  {
    icon: FileCheck2,
    title: "Clear Details",
    tagline: "Real condition & warranty",
    bgImage: "/images/prod-monitor.jpg",
    overlay: "from-white/95 via-[#F8FAFC]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-slate-700 text-white",
  },
  {
    icon: MessageCircle,
    title: "Fast Support",
    tagline: "Direct help on WhatsApp",
    bgImage: "/images/prod-keyboard-mouse.jpg",
    overlay: "from-white/95 via-[#F1F5F9]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-[#2D4F6C] text-white",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-16 bg-gradient-to-b from-white via-[#F8FAFC] to-[#F1F5F9] border-y border-neutral-200/80">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="left">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-11">
            <span className="inline-block rounded-full bg-[#3B6486] px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
              Why NAMMA TECH MART
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
              Why Buy From Us?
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
                <InteractiveCard className="h-full rounded-2xl">
                  <div
                    className={`group relative h-full min-h-[135px] sm:min-h-[175px] overflow-hidden rounded-2xl border bg-white p-3.5 sm:p-6 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-[0_18px_36px_rgba(30,41,59,0.1)] ${feature.borderClass}`}
                  >
                    <Image
                      src={feature.bgImage}
                      alt={feature.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className={`absolute inset-0 bg-gradient-to-br ${feature.overlay} transition-opacity duration-300`}
                    />

                    <div className="relative z-10">
                      <div
                        className={`flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-xl shadow-md mb-2.5 sm:mb-4 transition-transform duration-300 group-hover:scale-105 ${feature.iconClass}`}
                      >
                        <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>
                      <h3 className="text-xs sm:text-base font-black text-[#1E293B] leading-snug">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-[11px] sm:text-xs font-semibold text-neutral-600">
                        {feature.tagline}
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
