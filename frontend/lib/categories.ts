import type { CategoryInfo } from "./types";

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "new-laptops",
    name: "New Laptops",
    shortDescription: "Factory-sealed business & ultrabook models",
    image: "/images/prod-asus-laptop.jpg",
    href: "/laptops?condition=New",
  },
  {
    id: "refurbished-laptops",
    name: "Refurbished Laptops",
    shortDescription: "40-point tested enterprise laptops with warranty",
    image: "/images/prod-hp-elitebook.jpg",
    href: "/laptops?condition=Refurbished",
  },
  {
    id: "second-hand-laptops",
    name: "Second-hand Laptops",
    shortDescription: "Value pre-owned systems verified by technicians",
    image: "/images/prod-lenovo-thinkpad.jpg",
    href: "/laptops?condition=Second-hand",
  },
  {
    id: "desktop-pcs",
    name: "Desktop PCs",
    shortDescription: "Compact office & commercial workstation towers",
    image: "/images/prod-desktop-pc.jpg",
    href: "/desktops",
  },
  {
    id: "gaming-pcs",
    name: "Gaming PCs",
    shortDescription: "High-FPS custom rigs with RTX & Ryzen power",
    image: "/images/prod-gaming-pc.jpg",
    href: "/gaming-pcs",
  },
  {
    id: "monitors",
    name: "Monitors",
    shortDescription: "FHD, QHD & 4K IPS displays for studio & work",
    image: "/images/prod-monitor.jpg",
    href: "/products?category=Monitors",
  },
  {
    id: "accessories",
    name: "Accessories",
    shortDescription: "Mechanical keyboards, ergonomic mice & docks",
    image: "/images/prod-keyboard-mouse.jpg",
    href: "/accessories",
  },
  {
    id: "computer-components",
    name: "Computer Components",
    shortDescription: "NVMe Gen4 SSDs, DDR4/DDR5 RAM & upgrades",
    image: "/images/prod-ssd-ram.jpg",
    href: "/products?category=Computer+Components",
  },
];
