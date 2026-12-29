import type { CategoryInfo } from "./types";

export const CATEGORIES: CategoryInfo[] = [
  {
    id: "new-laptops",
    name: "New Laptops",
    shortDescription: "Brand new laptops with company warranty",
    image: "/images/prod-asus-laptop.jpg",
    href: "/laptops?condition=New",
  },
  {
    id: "refurbished-laptops",
    name: "Refurbished Laptops",
    shortDescription: "Tested office laptops at lower prices",
    image: "/images/prod-hp-elitebook.jpg",
    href: "/laptops?condition=Refurbished",
  },
  {
    id: "second-hand-laptops",
    name: "Second-hand Laptops",
    shortDescription: "Budget-friendly used laptops",
    image: "/images/prod-lenovo-thinkpad.jpg",
    href: "/laptops?condition=Second-hand",
  },
  {
    id: "desktop-pcs",
    name: "Desktop PCs",
    shortDescription: "Reliable PCs for office and shop work",
    image: "/images/prod-desktop-pc.jpg",
    href: "/desktops",
  },
  {
    id: "gaming-pcs",
    name: "Gaming PCs",
    shortDescription: "Fast custom PCs for gaming and editing",
    image: "/images/prod-gaming-pc.jpg",
    href: "/gaming-pcs",
  },
  {
    id: "monitors",
    name: "Monitors",
    shortDescription: "Clear HD and 4K screens for work or home",
    image: "/images/prod-monitor.jpg",
    href: "/products?category=Monitors",
  },
  {
    id: "accessories",
    name: "Accessories",
    shortDescription: "Keyboards, mice, and desk accessories",
    image: "/images/prod-keyboard-mouse.jpg",
    href: "/accessories",
  },
  {
    id: "computer-components",
    name: "Computer Components",
    shortDescription: "Fast SSD storage and RAM upgrades",
    image: "/images/prod-ssd-ram.jpg",
    href: "/products?category=Computer+Components",
  },
];
