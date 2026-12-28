export interface HeroOfferBanner {
  id: string;
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle: string;
  badgeTop: string;
  badgeBottom: string;
  termsNote: string;
  image: string;
  ctaLabel: string;
  ctaHref: string;
  whatsappMessage: string;
  theme: "charcoal" | "warm-light" | "slate";
}

export interface StripOffer {
  id: string;
  tag: string;
  badgeCode: string;
  headlinePrefix: string;
  headlineHighlight: string;
  headlineSuffix: string;
  subtext: string;
  validity: string;
  terms: string;
  whatsappMessage: string;
  bgImage: string;
  colorTheme: "amber" | "blue" | "purple";
}

export interface SpotlightOfferCard {
  id: string;
  brandTag: string;
  title: string;
  subtitle: string;
  badge: string;
  image: string;
  ctaLabel: string;
  href: string;
  accentColor: "orange" | "blue" | "emerald" | "amber";
}

export const HERO_OFFER_BANNERS: HeroOfferBanner[] = [
  {
    id: "year-end-tech-upgrade",
    eyebrow: "YEAR-END TECH UPGRADE EVENT",
    title: "SMART TECH SAVINGS.",
    highlight: "CERTIFIED QUALITY.",
    subtitle:
      "Upgrade to business-grade Dell Latitude, HP EliteBook, and ThinkPad laptops or custom workstations with instant WhatsApp consultation.",
    badgeTop: "EXCHANGE BONUS +",
    badgeBottom: "FLEXIBLE EMI OPTIONS*",
    termsNote: "Applicable on select New & Refurbished hardware. T&C Apply.",
    image: "/images/refurbished-laptops.jpg",
    ctaLabel: "Explore Laptop Offers",
    ctaHref: "/laptops",
    whatsappMessage:
      "Hi NAMMA TECH MART, I would like to know about the Year-End Tech Upgrade offers on laptops.",
    theme: "charcoal",
  },
  {
    id: "winter-workstation-combo",
    eyebrow: "WINTER WORKSTATION & GAMING SPECIALS",
    title: "BUILD SMART.",
    highlight: "PERFORM MORE.",
    subtitle:
      "Bundle custom Desktop PCs or RTX Gaming Rigs with 27-inch QHD IPS monitors and NVMe Gen4 upgrades—checked and stress-tested by our engineers.",
    badgeTop: "FREE ASSEMBLY &",
    badgeBottom: "EXTENDED SUPPORT*",
    termsNote: "Valid across Desktop PCs, Gaming Rigs & Monitors. T&C Apply.",
    image: "/images/hero-tech.jpg",
    ctaLabel: "Explore Gaming & Desktops",
    ctaHref: "/gaming-pcs",
    whatsappMessage:
      "Hi NAMMA TECH MART, please share details on your Winter Workstation and Gaming PC bundle offers.",
    theme: "warm-light",
  },
  {
    id: "corporate-student-fleet",
    eyebrow: "TEAM, OFFICE & STUDENT DEALS",
    title: "BULK & STUDENT",
    highlight: "ADVANTAGE OFFERS",
    subtitle:
      "Equipping an office team, startup, or college setup? Get curated Grade-A refurbished laptops with dedicated hardware warranty and GST billing.",
    badgeTop: "VOLUME BENEFITS +",
    badgeBottom: "PRIORITY WARRANTY*",
    termsNote: "Direct specialist support via WhatsApp. T&C Apply.",
    image: "/images/prod-hp-elitebook.jpg",
    ctaLabel: "View Refurbished Collection",
    ctaHref: "/laptops?condition=Refurbished",
    whatsappMessage:
      "Hi NAMMA TECH MART, I am enquiring about Bulk / Student laptop offers and availability.",
    theme: "slate",
  },
];

export const STRIP_OFFERS: StripOffer[] = [
  {
    id: "instant-card-offer",
    tag: "PARTNER OFFER",
    badgeCode: "NTM+",
    headlinePrefix: "Up to ",
    headlineHighlight: "10% Instant Benefits*",
    headlineSuffix: "",
    subtext: "on Select Bank Cards, UPI & Exchange Upgrades",
    validity: "Valid till 31st Dec'26",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, please share details on the current card/UPI and exchange offers.",
    bgImage: "/images/hero-tech.jpg",
    colorTheme: "amber",
  },
  {
    id: "no-cost-emi",
    tag: "EASY UPGRADES",
    badgeCode: "EMI",
    headlinePrefix: "Flexible ",
    headlineHighlight: "Zero-Hassle EMI*",
    headlineSuffix: " Options",
    subtext: "Available on New Laptops, Gaming PCs & Studio Monitors",
    validity: "Valid till 31st Dec'26",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, I want to enquire about EMI options for a laptop or PC.",
    bgImage: "/images/refurbished-laptops.jpg",
    colorTheme: "blue",
  },
  {
    id: "free-ssd-ram-check",
    tag: "TECH BONUS",
    badgeCode: "PRO",
    headlinePrefix: "Complimentary ",
    headlineHighlight: "Setup & Health Check*",
    headlineSuffix: "",
    subtext: "Includes OS optimization & upgrade compatibility support",
    validity: "Limited Time Offer",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, tell me more about your bundle setup and upgrade offers.",
    bgImage: "/images/prod-gaming-pc.jpg",
    colorTheme: "purple",
  },
];

export const SPOTLIGHT_OFFERS: SpotlightOfferCard[] = [
  {
    id: "spot-windows-11-laptops",
    brandTag: "NEW ARRIVALS • WINDOWS 11",
    title: "Speed you can feel. Built to go all day.",
    subtitle:
      "Explore ASUS Zenbook OLED, HP ProBook & Intel Core Ultra ultrabooks.",
    badge: "New Models",
    image: "/images/prod-asus-laptop.jpg",
    ctaLabel: "Explore Now",
    href: "/laptops?condition=New",
    accentColor: "blue",
  },
  {
    id: "spot-refurbished-enterprise",
    brandTag: "CERTIFIED REFURBISHED",
    title: "Enterprise Latitude & EliteBook Deals",
    subtitle:
      "40-point tested corporate laptops backed by 6-month hardware warranty.",
    badge: "Best Value",
    image: "/images/prod-dell-latitude.jpg",
    ctaLabel: "Explore Now",
    href: "/laptops?condition=Refurbished",
    accentColor: "orange",
  },
  {
    id: "spot-rtx-gaming-rigs",
    brandTag: "CUSTOM GAMING BUILDS",
    title: "Apex & Titan RTX Gaming Towers",
    subtitle:
      "High-airflow custom rigs with RTX 4060 / 4070 Super & DDR5 memory.",
    badge: "Custom Built",
    image: "/images/prod-gaming-pc.jpg",
    ctaLabel: "Explore Now",
    href: "/gaming-pcs",
    accentColor: "amber",
  },
  {
    id: "spot-monitors-display",
    brandTag: "WORKSTATION DISPLAYS",
    title: "Borderless QHD & IPS Office Monitors",
    subtitle:
      "Single-cable USB-C charging displays and ergonomic dual-screen setups.",
    badge: "In Stock",
    image: "/images/prod-monitor.jpg",
    ctaLabel: "Explore Now",
    href: "/products?category=Monitors",
    accentColor: "emerald",
  },
  {
    id: "spot-accessories-peripherals",
    brandTag: "DESK ESSENTIALS",
    title: "Wireless Mechanical Keyboards & Mice",
    subtitle:
      "Multi-device tactile peripherals for clean, productive workspaces.",
    badge: "Desk Upgrade",
    image: "/images/prod-keyboard-mouse.jpg",
    ctaLabel: "Explore Now",
    href: "/accessories",
    accentColor: "orange",
  },
  {
    id: "spot-ssd-ram-upgrades",
    brandTag: "PERFORMANCE BOOST",
    title: "NVMe Gen4 SSD & DDR5 RAM Bundles",
    subtitle:
      "Instant speed upgrades for laptops and desktops with compatibility check.",
    badge: "Upgrade Special",
    image: "/images/prod-ssd-ram.jpg",
    ctaLabel: "Explore Now",
    href: "/products?category=Computer+Components",
    accentColor: "blue",
  },
];
