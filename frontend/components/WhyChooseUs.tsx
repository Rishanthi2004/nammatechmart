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
    overlay: "from-[#E8F1FF]/96 via-[#E8F1FF]/88 to-[#DBEAFE]/76",
    borderClass: "border-[#C6DAFC] hover:border-[#3478DB]",
    iconClass: "bg-[#3478DB] text-white",
  },
  {
    icon: Layers,
    title: "New & Used Options",
    tagline: "Choices for every budget",
    bgImage: "/images/refurbished-laptops.jpg",
    overlay: "from-[#E7F7F0]/96 via-[#E7F7F0]/88 to-[#D1FAE5]/76",
    borderClass: "border-[#A7F3D0] hover:border-[#059669]",
    iconClass: "bg-[#059669] text-white",
  },
  {
    icon: FileCheck2,
    title: "Clear Details",
    tagline: "Real condition & warranty",
    bgImage: "/images/prod-monitor.jpg",
    overlay: "from-[#FFF4D9]/96 via-[#FFF4D9]/88 to-[#FEF3C7]/76",
    borderClass: "border-[#FDE68A] hover:border-[#D97706]",
    iconClass: "bg-[#D97706] text-white",
  },
  {
    icon: MessageCircle,
    title: "Fast Support",
    tagline: "Direct help on WhatsApp",
    bgImage: "/images/prod-keyboard-mouse.jpg",
    overlay: "from-[#FFE8ED]/96 via-[#FFE8ED]/88 to-[#FFE4E6]/76",
    borderClass: "border-[#FECDD3] hover:border-[#E11D48]",
    iconClass: "bg-[#E11D48] text-white",
  },
];

export function WhyChooseUs() {
  return (
    <section className="relative overflow-hidden py-8 sm:py-16 bg-white border-b border-[#E2E8F0]">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="left">
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-11">
            <span className="inline-block rounded-full bg-[#E8F1FF] border border-[#C6DAFC] px-3.5 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-[#3478DB]">
              Why NAMMA TECH MART
            </span>
            <h2 className="mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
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
                      <p className="mt-1 text-[11px] sm:text-xs font-semibold text-slate-600">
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
