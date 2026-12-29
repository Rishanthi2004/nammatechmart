import Image from "next/image";
import { ShieldCheck, Layers, FileCheck2, MessageCircle } from "lucide-react";
import { InteractiveCard, RevealOnScroll } from "./MotionPrimitives";

const FEATURES = [
  {
    icon: ShieldCheck,
    title: "Quality Checked Products",
    description: "Every device is tested by technicians before listing.",
    bgImage: "/images/prod-dell-latitude.jpg",
    overlay: "from-white/95 via-[#F8FAFC]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-[#3B6486] text-white",
  },
  {
    icon: Layers,
    title: "New & Refurbished Options",
    description: "Factory-new, certified refurbished & pre-owned hardware.",
    bgImage: "/images/refurbished-laptops.jpg",
    overlay: "from-white/95 via-[#F1F5F9]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-[#1E293B] text-white",
  },
  {
    icon: FileCheck2,
    title: "Transparent Product Info",
    description: "Exact specs, condition grade & warranty listed clearly.",
    bgImage: "/images/prod-monitor.jpg",
    overlay: "from-white/95 via-[#F8FAFC]/88 to-[#E2E8F0]/72",
    borderClass: "border-slate-200 hover:border-[#3B6486]/60",
    iconClass: "bg-slate-700 text-white",
  },
  {
    icon: MessageCircle,
    title: "Direct WhatsApp Support",
    description: "Fast answers & live stock photos from our team.",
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
        <RevealOnScroll>
          <div className="text-center max-w-xl mx-auto mb-6 sm:mb-11">
            <span className="inline-block rounded-full bg-[#3B6486] px-3 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white">
              Our Promise
            </span>
            <h2 className="mt-1.5 sm:mt-2 text-xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
              Why Choose Us?
            </h2>
          </div>
        </RevealOnScroll>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <RevealOnScroll key={feature.title} delayMs={index * 35}>
                <InteractiveCard className="h-full rounded-2xl" maxTilt={5}>
                  <div
                    className={`group relative h-full min-h-[155px] sm:min-h-[215px] overflow-hidden rounded-2xl border-2 bg-white p-3.5 sm:p-6 flex flex-col justify-between shadow-sm transition-all duration-300 hover:shadow-[0_20px_40px_rgba(30,41,59,0.12)] ${feature.borderClass}`}
                  >
                    <span aria-hidden="true" className="shine-sweep" />
                    {/* Crisp Bright Background Image */}
                    <Image
                      src={feature.bgImage}
                      alt={feature.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                    {/* Bright Luminous Colour Wash */}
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
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
