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
    subtitle: "Dell Latitude • HP EliteBook • ThinkPad",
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
    subtitle: "Custom Desktops • RTX Gaming Rigs • QHD Monitors",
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
    subtitle: "Grade-A Laptops • Warranty • GST Billing",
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
    subtext: "Select Cards, UPI & Exchange",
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
    subtext: "New Laptops & Gaming PCs",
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
    subtext: "OS Optimization & Health Check",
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
    title: "Speed you can feel.",
    subtitle: "ASUS Zenbook • HP ProBook",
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
    subtitle: "40-point tested • 6-month warranty",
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
    subtitle: "RTX 4060 / 4070 Super • DDR5",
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
    subtitle: "QHD USB-C & IPS displays",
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
    subtitle: "Wireless keyboards & mice",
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
    subtitle: "NVMe Gen4 SSD & DDR5 RAM",
    badge: "Upgrade Special",
    image: "/images/prod-ssd-ram.jpg",
    ctaLabel: "Explore Now",
    href: "/products?category=Computer+Components",
    accentColor: "blue",
  },
];
