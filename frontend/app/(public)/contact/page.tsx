"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronRight,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from "lucide-react";
import { useStorefront } from "@/components/StorefrontProvider";
import { RevealOnScroll } from "@/components/MotionPrimitives";

export default function ContactPage() {
  const {
    contactSettings,
    getGeneralWhatsAppHref,
    whatsappDisplay,
    recordWhatsAppClick,
  } = useStorefront();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState("Refurbished Laptop");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const composed = [
      "Hi NAMMA TECH MART,",
      "",
      `Name: ${name || "Customer"}`,
      `Phone: ${phone || "Not provided"}`,
      `Looking For: ${interest}`,
      `Message: ${message || "Please share available options."}`,
    ].join("\n");

    setSubmitted(true);
    recordWhatsAppClick({
      category: interest,
      source: "contact_form",
    });
    window.open(
      getGeneralWhatsAppHref(composed),
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="bg-[#F7F4EA] min-h-screen pb-16">
      {/* Header */}
      <div className="bg-white border-b border-[#E8DFD0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-xs font-medium text-[#343D35]/65 mb-3"
          >
            <Link href="/" className="hover:text-[#C87955] transition-colors">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#8FAE91]" />
            <span className="text-[#343D35] font-semibold">Contact Us</span>
          </nav>

          <RevealOnScroll direction="left" once>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#343D35]">
              {contactSettings.pageTitle}
            </h1>
            <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#343D35]/75">
              {contactSettings.pageSubtitle}
            </p>
          </RevealOnScroll>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Contact Cards */}
          <RevealOnScroll direction="left" once className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl border border-[#8FAE91]/60 bg-gradient-to-br from-[#FFFFFF] via-[#F7F4EA] to-[#8FAE91]/20 p-6 sm:p-8 text-[#343D35] shadow-xs space-y-5">
              <span className="inline-block rounded-full bg-white border border-[#8FAE91]/60 px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#343D35]">
                Fastest Response
              </span>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#343D35]">
                {contactSettings.supportTitle}
              </h2>
              <p className="text-sm text-[#343D35]/75 leading-relaxed">
                {contactSettings.supportDescription}
              </p>
              <a
                href={getGeneralWhatsAppHref()}
                onClick={() =>
                  recordWhatsAppClick({
                    category: "General",
                    source: "contact_card",
                  })
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#C87955] px-5 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#B36744] transition-colors"
              >
                <MessageCircle className="h-5 w-5" />
                <span>Chat on WhatsApp ({whatsappDisplay})</span>
              </a>
            </div>

            <div className="rounded-2xl border border-[#E8DFD0] bg-white p-6 space-y-4 shadow-xs">
              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#8FAE91]/20 text-[#343D35] shrink-0">
                  <Mail className="h-5 w-5 text-[#8FAE91]" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#343D35]">Email</h3>
                  <a
                    href={`mailto:${contactSettings.email}`}
                    className="text-sm text-[#343D35]/75 hover:text-[#C87955] transition-colors"
                  >
                    {contactSettings.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F7F4EA] text-[#C87955] shrink-0">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#343D35]">
                    Store Location
                  </h3>
                  <p className="text-sm text-[#343D35]/75">
                    {contactSettings.address}
                  </p>
                  {contactSettings.googleMapsUrl && (
                    <a
                      href={contactSettings.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-bold text-[#773F4A] hover:underline"
                    >
                      View on Google Maps &rarr;
                    </a>
                  )}
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8DFD0]/70 text-[#773F4A] shrink-0">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#343D35]">
                    Business Hours
                  </h3>
                  <p className="text-sm text-[#343D35]/75">
                    {contactSettings.workingHours}
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>

          {/* Enquiry Form (Routes directly into WhatsApp message) */}
          <RevealOnScroll direction="right" delayMs={80} once className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E8DFD0] bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="text-xl font-extrabold text-[#343D35]">
                Send Us a Message
              </h2>
              <p className="mt-1 text-sm text-neutral-500">
                Tell us what you need and we will open a quick WhatsApp chat
                with our team.
              </p>

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g., Karthik Rao"
                      className="w-full h-11 rounded-lg border border-[#E8DFD0] bg-[#F7F4EA] px-3.5 text-sm text-[#343D35] focus:border-[#C87955] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C87955]/20"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
                    >
                      Phone / WhatsApp Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98XXX XXXXX"
                      className="w-full h-11 rounded-lg border border-[#E8DFD0] bg-[#F7F4EA] px-3.5 text-sm text-[#343D35] focus:border-[#C87955] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C87955]/20"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
                  >
                    Interested Category
                  </label>
                  <select
                    id="contact-interest"
                    value={interest}
                    onChange={(e) => setInterest(e.target.value)}
                    className="w-full h-11 rounded-lg border border-[#E8DFD0] bg-[#F7F4EA] px-3.5 text-sm text-[#343D35] focus:border-[#C87955] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C87955]/20"
                  >
                    <option value="New Laptop">New Laptop</option>
                    <option value="Refurbished Laptop">
                      Refurbished Laptop
                    </option>
                    <option value="Second-hand Laptop">
                      Second-hand Laptop
                    </option>
                    <option value="Desktop PC">Desktop PC</option>
                    <option value="Custom Gaming PC">Custom Gaming PC</option>
                    <option value="Monitors & Accessories">
                      Monitors &amp; Accessories
                    </option>
                    <option value="SSD / RAM Upgrade">
                      SSD / RAM Upgrade
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold uppercase tracking-wider text-neutral-500 mb-1.5"
                  >
                    Requirements / Model Enquiry
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us what specs, software usage, or model you are looking for..."
                    className="w-full rounded-lg border border-[#E8DFD0] bg-[#F7F4EA] p-3.5 text-sm text-[#343D35] focus:border-[#C87955] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#C87955]/20"
                  />
                </div>

                {submitted && (
                  <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-semibold text-emerald-700">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>
                      Opening WhatsApp with your enquiry details! If blocked by
                      your browser, use the direct WhatsApp button on the left.
                    </span>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C87955] px-7 py-3.5 text-sm font-bold text-white shadow-md hover:bg-[#B36744] transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message on WhatsApp</span>
                </button>
              </form>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </div>
  );
}
