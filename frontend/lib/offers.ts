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
  theme: "charcoal" | "warm-light" | "slate" | "mint";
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
  colorTheme: "amber" | "blue" | "purple" | "emerald";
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
  accentColor: "orange" | "blue" | "emerald" | "amber" | "purple" | "pink";
}

export const HERO_OFFER_BANNERS: HeroOfferBanner[] = [
  {
    id: "year-end-tech-upgrade",
    eyebrow: "LAPTOP DEALS",
    title: "SAVE ON",
    highlight: "QUALITY LAPTOPS.",
    subtitle: "Tested Dell, HP & Lenovo laptops ready to use.",
    badgeTop: "EXCHANGE OFFER +",
    badgeBottom: "EASY EMI*",
    termsNote: "Available on select models. T&C Apply.",
    image: "/images/refurbished-laptops.jpg",
    ctaLabel: "View Products",
    ctaHref: "/laptops",
    whatsappMessage:
      "Hi NAMMA TECH MART, I want to check your current laptop offers.",
    theme: "charcoal",
  },
  {
    id: "winter-workstation-combo",
    eyebrow: "PC & MONITOR DEALS",
    title: "BUILD YOUR",
    highlight: "CUSTOM PC.",
    subtitle: "Desktop PCs, gaming rigs & clear QHD monitors.",
    badgeTop: "FREE SETUP &",
    badgeBottom: "FULL SUPPORT*",
    termsNote: "On Desktops, Gaming PCs & Monitors. T&C Apply.",
    image: "/images/hero-tech.jpg",
    ctaLabel: "View Products",
    ctaHref: "/gaming-pcs",
    whatsappMessage:
      "Hi NAMMA TECH MART, please share details on your PC and monitor offers.",
    theme: "warm-light",
  },
  {
    id: "corporate-student-fleet",
    eyebrow: "OFFICE & STUDENT DEALS",
    title: "BULK & STUDENT",
    highlight: "LAPTOP OFFERS",
    subtitle: "Special rates for schools, startups, and teams.",
    badgeTop: "BULK SAVINGS +",
    badgeBottom: "WARRANTY*",
    termsNote: "Ask on WhatsApp for bulk pricing. T&C Apply.",
    image: "/images/prod-hp-elitebook.jpg",
    ctaLabel: "Learn More",
    ctaHref: "/laptops?condition=Refurbished",
    whatsappMessage:
      "Hi NAMMA TECH MART, I want to enquire about bulk or student laptop pricing.",
    theme: "slate",
  },
];

export const STRIP_OFFERS: StripOffer[] = [
  {
    id: "instant-card-offer",
    tag: "SPECIAL OFFER",
    badgeCode: "NTM+",
    headlinePrefix: "Get ",
    headlineHighlight: "Exchange & Card Offers*",
    headlineSuffix: "",
    subtext: "On select cards, UPI & laptop exchange",
    validity: "Limited Time",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, please share current card and exchange offers.",
    bgImage: "/images/hero-tech.jpg",
    colorTheme: "amber",
  },
  {
    id: "no-cost-emi",
    tag: "EASY PAYMENTS",
    badgeCode: "EMI",
    headlinePrefix: "Simple ",
    headlineHighlight: "Monthly EMI*",
    headlineSuffix: " Plans",
    subtext: "On new laptops, gaming PCs & monitors",
    validity: "Limited Time",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, I want to know about EMI options.",
    bgImage: "/images/refurbished-laptops.jpg",
    colorTheme: "blue",
  },
  {
    id: "free-ssd-ram-check",
    tag: "FREE SERVICE",
    badgeCode: "PRO",
    headlinePrefix: "Free ",
    headlineHighlight: "Setup & Health Check*",
    headlineSuffix: "",
    subtext: "Windows setup and upgrade guidance included",
    validity: "With Every Purchase",
    terms: "*T&C Apply.",
    whatsappMessage:
      "Hi NAMMA TECH MART, tell me more about your setup and upgrade offers.",
    bgImage: "/images/prod-gaming-pc.jpg",
    colorTheme: "purple",
  },
];

export const SPOTLIGHT_OFFERS: SpotlightOfferCard[] = [
  {
    id: "spot-windows-11-laptops",
    brandTag: "NEW ARRIVALS",
    title: "Fast new Windows 11 laptops.",
    subtitle: "ASUS Zenbook • HP ProBook",
    badge: "New Models",
    image: "/images/prod-asus-laptop.jpg",
    ctaLabel: "View Products",
    href: "/laptops?condition=New",
    accentColor: "blue",
  },
  {
    id: "spot-refurbished-enterprise",
    brandTag: "REFURBISHED LAPTOPS",
    title: "Dell Latitude & HP EliteBook",
    subtitle: "Tested & backed by 6-month warranty",
    badge: "Best Value",
    image: "/images/prod-dell-latitude.jpg",
    ctaLabel: "View Products",
    href: "/laptops?condition=Refurbished",
    accentColor: "orange",
  },
  {
    id: "spot-rtx-gaming-rigs",
    brandTag: "GAMING PCs",
    title: "Custom RTX Gaming Desktops",
    subtitle: "RTX 4060 / 4070 Super • DDR5 RAM",
    badge: "Custom Built",
    image: "/images/prod-gaming-pc.jpg",
    ctaLabel: "View Products",
    href: "/gaming-pcs",
    accentColor: "amber",
  },
  {
    id: "spot-monitors-display",
    brandTag: "MONITORS",
    title: "Clear HD & QHD Office Monitors",
    subtitle: "Sharp displays for home or office",
    badge: "In Stock",
    image: "/images/prod-monitor.jpg",
    ctaLabel: "View Products",
    href: "/products?category=Monitors",
    accentColor: "emerald",
  },
  {
    id: "spot-accessories-peripherals",
    brandTag: "ACCESSORIES",
    title: "Wireless Keyboards & Mice",
    subtitle: "Clean, reliable desk accessories",
    badge: "Desk Gear",
    image: "/images/prod-keyboard-mouse.jpg",
    ctaLabel: "View Products",
    href: "/accessories",
    accentColor: "orange",
  },
  {
    id: "spot-ssd-ram-upgrades",
    brandTag: "UPGRADES",
    title: "Fast SSD & RAM Upgrades",
    subtitle: "Make your laptop or PC faster",
    badge: "Speed Boost",
    image: "/images/prod-ssd-ram.jpg",
    ctaLabel: "View Products",
    href: "/products?category=Computer+Components",
    accentColor: "blue",
  },
];
