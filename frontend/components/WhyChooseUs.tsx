"use client";

import { ShieldCheck, Layers, FileCheck2, MessageCircle } from "lucide-react";
import {
  InteractiveCard,
  RevealOnScroll,
  StaggerGroup,
  StaggerItem,
} from "./MotionPrimitives";

const FEATURES = [
  {
    number: "#01",
    icon: ShieldCheck,
    title: "Quality Checked Products",
    description: "Every device is tested by technicians before listing.",
  },
  {
    number: "#02",
    icon: Layers,
    title: "New & Refurbished Options",
    description: "Factory-new, certified refurbished & pre-owned hardware.",
  },
  {
    number: "#03",
    icon: FileCheck2,
    title: "Transparent Product Info",
    description: "Exact specs, condition grade & warranty listed clearly.",
  },
  {
    number: "#04",
    icon: MessageCircle,
    title: "Direct WhatsApp Support",
    description: "Fast answers & live stock photos from our team.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-10 sm:py-16 bg-white border-y border-neutral-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="up">
          <div className="text-center max-w-xl mx-auto mb-7 sm:mb-11 space-y-2">
            <span className="inline-block text-[11px] font-extrabold uppercase tracking-[0.22em] text-[#3B6486]">
              Our Promise
            </span>
            <h2 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-[#1E293B]">
              Why Choose Us?
            </h2>
          </div>
        </RevealOnScroll>

        <StaggerGroup
          staggerSec={0.08}
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <StaggerItem
                key={feature.title}
                direction={index % 2 === 0 ? "left" : "right"}
                className="h-full"
              >
                <InteractiveCard className="h-full rounded-2xl" maxTilt={4}>
                  <div className="group h-full rounded-2xl border border-neutral-200/90 bg-[#F8FAFC] p-4 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:bg-white hover:border-[#3B6486]/70 hover:shadow-[0_18px_36px_rgba(30,41,59,0.09)]">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs sm:text-sm font-black text-[#3B6486]">
                          {feature.number}
                        </span>
                        <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-xl bg-white border border-neutral-200 text-[#3B6486] group-hover:bg-[#3B6486] group-hover:text-white group-hover:border-[#3B6486] transition-colors">
                          <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                      </div>
                      <h3 className="text-xs sm:text-base font-extrabold text-[#1E293B] leading-snug">
                        {feature.title}
                      </h3>
                      <p className="text-[11px] sm:text-xs font-medium leading-relaxed text-neutral-500">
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
