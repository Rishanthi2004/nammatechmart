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
    number: "#1",
    icon: ShieldCheck,
    title: "Quality Checked",
    description:
      "Every laptop, desktop, and component passes a technician multi-point inspection before listing.",
  },
  {
    number: "#2",
    icon: Layers,
    title: "New & Refurbished",
    description:
      "Choose sealed factory-new units, certified refurbished business laptops, or inspected pre-owned stock.",
  },
  {
    number: "#3",
    icon: FileCheck2,
    title: "Transparent Specs",
    description:
      "Exact processor generation, RAM capacity, SSD health, condition grade, and warranty terms shown upfront.",
  },
  {
    number: "#4",
    icon: MessageCircle,
    title: "Direct WhatsApp",
    description:
      "Connect directly with our team for real product photos, availability confirmation, and instant quotes.",
  },
];

export function WhyChooseUs() {
  return (
    <section className="py-10 sm:py-16 bg-[#F8FAFC] border-y border-neutral-200/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll direction="left">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7 sm:mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#2563EB]">
                Our Standards
              </span>
              <h2 className="mt-1 text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Why Choose Namma Tech Mart
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-neutral-500">
              Built for clear technical clarity, verified hardware quality, and
              fast direct enquiries.
            </p>
          </div>
        </RevealOnScroll>

        <StaggerGroup
          staggerSec={0.08}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5"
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
                  <div className="group relative h-full rounded-2xl border border-neutral-200/90 bg-white p-5 sm:p-6 flex flex-col justify-between shadow-xs transition-all duration-300 hover:border-[#2563EB]/60 hover:shadow-[0_18px_36px_rgba(15,23,42,0.08)]">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg sm:text-xl font-black tracking-tight text-[#2563EB]">
                          {feature.number}
                        </span>
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8FAFC] border border-neutral-200 text-[#0F172A] group-hover:bg-[#2563EB] group-hover:border-[#2563EB] group-hover:text-white transition-colors">
                          <Icon className="h-4 w-4" />
                        </div>
                      </div>

                      <div>
                        <h3 className="text-base sm:text-lg font-extrabold text-[#0F172A]">
                          {feature.title}
                        </h3>
                        <p className="mt-2 text-xs sm:text-sm leading-relaxed text-neutral-600">
                          {feature.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 h-0.5 w-10 rounded-full bg-neutral-200 group-hover:w-full group-hover:bg-[#2563EB] transition-all duration-300" />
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
