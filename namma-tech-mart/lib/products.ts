import type { Product, ProductFilterState } from "./types";

export const PRODUCTS: Product[] = [
  {
    id: "dell-latitude-5430-i5-12th",
    name: "Dell Latitude 5430 Business Laptop",
    brand: "Dell",
    model: "Latitude 5430",
    category: "Refurbished Laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-1235U (12th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '14" Full HD (1920x1080) Anti-Glare IPS',
    operatingSystem: "Windows 11 Pro (Licensed)",
    ports: "2x Thunderbolt 4, 2x USB 3.2, HDMI 2.0, RJ-45 Ethernet",
    description:
      "Enterprise-grade 14-inch business ultrabook engineered for all-day office productivity, remote meetings, and multitasking. Professionally refurbished through a 40-point hardware diagnostic, thermal paste refresh, and battery health verification.",
    images: [
      "/images/prod-dell-latitude.jpg",
      "/images/refurbished-laptops.jpg",
      "/images/prod-hp-elitebook.jpg",
    ],
    warranty: "6 Months NAMMA TECH MART Hardware Warranty",
    availability: "In Stock",
    sku: "NTM-DEL-5430-RF",
    featured: true,
    bestValue: true,
    createdAt: "2026-12-20T10:00:00Z",
  },
  {
    id: "hp-elitebook-840-g8-i7",
    name: "HP EliteBook 840 G8 Ultrabook",
    brand: "HP",
    model: "EliteBook 840 G8",
    category: "Refurbished Laptops",
    condition: "Refurbished",
    processor: "Intel Core i7-1165G7 (11th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '14" Full HD IPS 400-Nit Narrow Bezel',
    operatingSystem: "Windows 11 Pro (Licensed)",
    ports: "2x Thunderbolt 4, 2x USB-A 3.1, HDMI 2.0, Audio Jack",
    description:
      "Precision CNC-aluminum chassis with Bang & Olufsen tuned audio, backlit spill-resistant keyboard, and rapid-charge battery. Ideal for executives, developers, and consultants looking for flagship build quality at smart value.",
    images: [
      "/images/prod-hp-elitebook.jpg",
      "/images/refurbished-laptops.jpg",
      "/images/prod-dell-latitude.jpg",
    ],
    warranty: "6 Months NAMMA TECH MART Hardware Warranty",
    availability: "In Stock",
    sku: "NTM-HPE-840G8-RF",
    featured: true,
    bestValue: true,
    createdAt: "2026-12-19T14:30:00Z",
  },
  {
    id: "lenovo-thinkpad-t14-gen2",
    name: "Lenovo ThinkPad T14 Gen 2 Enterprise",
    brand: "Lenovo",
    model: "ThinkPad T14 Gen 2",
    category: "Refurbished Laptops",
    condition: "Refurbished",
    processor: "Intel Core i5-1145G7 (11th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '14" Full HD Anti-Glare IPS',
    operatingSystem: "Windows 11 Pro",
    ports: "2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.0, RJ-45, MicroSD",
    description:
      "Legendary ThinkPad keyboard ergonomics paired with MIL-STD-810H durability. Thoroughly stress-tested by NAMMA TECH MART technicians for thermal stability, display uniformity, and battery endurance.",
    images: [
      "/images/prod-lenovo-thinkpad.jpg",
      "/images/refurbished-laptops.jpg",
      "/images/prod-dell-latitude.jpg",
    ],
    warranty: "6 Months NAMMA TECH MART Hardware Warranty",
    availability: "In Stock",
    sku: "NTM-LEN-T14G2-RF",
    featured: true,
    bestValue: true,
    createdAt: "2026-12-18T11:20:00Z",
  },
  {
    id: "asus-zenbook-14-oled-new",
    name: "ASUS Zenbook 14 OLED Evo",
    brand: "ASUS",
    model: "Zenbook 14 UX3405",
    category: "New Laptops",
    condition: "New",
    processor: "Intel Core Ultra 7 155H",
    ram: "16GB LPDDR5X",
    storage: "1TB NVMe PCIe 4.0 SSD",
    graphics: "Intel Arc Graphics",
    display: '14" 2.8K OLED 120Hz HDR Display',
    operatingSystem: "Windows 11 Home (Licensed)",
    ports: "2x Thunderbolt 4, 1x USB 3.2 Gen 1 Type-A, HDMI 2.1",
    description:
      "Brand-new factory-sealed ASUS Zenbook 14 OLED featuring an ultra-slim all-metal chassis, vivid 120Hz OLED display, and next-gen AI-ready Core Ultra architecture for creators and professionals.",
    images: [
      "/images/prod-asus-laptop.jpg",
      "/images/prod-hp-elitebook.jpg",
    ],
    warranty: "1 Year Official Manufacturer Warranty",
    availability: "In Stock",
    sku: "NTM-ASU-UX3405-NW",
    featured: true,
    bestValue: false,
    createdAt: "2026-12-24T09:00:00Z",
  },
  {
    id: "dell-latitude-7420-secondhand",
    name: "Dell Latitude 7420 Carbon Ultrabook",
    brand: "Dell",
    model: "Latitude 7420",
    category: "Second-hand Laptops",
    condition: "Second-hand",
    processor: "Intel Core i5-1135G7 (11th Gen)",
    ram: "16GB LPDDR4x",
    storage: "256GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '14" Full HD Anti-Glare Narrow Border',
    operatingSystem: "Windows 11 Pro",
    ports: "2x Thunderbolt 4, 1x USB 3.2, HDMI 2.0, MicroSD",
    description:
      "Clean, gently used corporate-lease Dell Latitude 7420 checked by our senior engineers. Zero functional faults, crisp keyboard, verified SSD health above 95%, and reliable battery backup for students and office professionals.",
    images: [
      "/images/prod-dell-latitude.jpg",
      "/images/refurbished-laptops.jpg",
    ],
    warranty: "3 Months NAMMA TECH MART Testing Warranty",
    availability: "In Stock",
    sku: "NTM-DEL-7420-SH",
    featured: false,
    bestValue: true,
    createdAt: "2026-12-16T15:10:00Z",
  },
  {
    id: "lenovo-thinkpad-x1-carbon-g9-sh",
    name: "Lenovo ThinkPad X1 Carbon Gen 9",
    brand: "Lenovo",
    model: "ThinkPad X1 Carbon Gen 9",
    category: "Second-hand Laptops",
    condition: "Second-hand",
    processor: "Intel Core i7-1185G7 (11th Gen)",
    ram: "16GB LPDDR4x",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '14" WUXGA (1920x1200) 16:10 Anti-Glare',
    operatingSystem: "Windows 11 Pro",
    ports: "2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.0",
    description:
      "Featherweight carbon-fiber flagship ultrabook weighing just 1.13 kg with a tall 16:10 IPS display. Grade-A pre-owned unit inspected for hinge tension, port integrity, and thermal efficiency.",
    images: [
      "/images/prod-lenovo-thinkpad.jpg",
      "/images/refurbished-laptops.jpg",
    ],
    warranty: "3 Months NAMMA TECH MART Testing Warranty",
    availability: "Limited Stock",
    sku: "NTM-LEN-X1G9-SH",
    featured: false,
    bestValue: true,
    createdAt: "2026-12-15T12:00:00Z",
  },
  {
    id: "asus-vivobook-16-new",
    name: "ASUS Vivobook 16 Productivity Edition",
    brand: "ASUS",
    model: "Vivobook 16 X1605",
    category: "New Laptops",
    condition: "New",
    processor: "Intel Core i5-13500H (13th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '16" WUXGA (1920x1200) 16:10 IPS',
    operatingSystem: "Windows 11 Home",
    ports: "1x USB-C 3.2, 2x USB-A 3.2, 1x USB 2.0, HDMI 1.4",
    description:
      "Expansive 16-inch 16:10 workstation laptop powered by an H-series 13th Gen Intel Core i5 processor. Built for spreadsheets, coding, accounting software, and smooth daily multitasking.",
    images: [
      "/images/prod-asus-laptop.jpg",
      "/images/prod-dell-latitude.jpg",
    ],
    warranty: "1 Year Official ASUS Warranty",
    availability: "In Stock",
    sku: "NTM-ASU-X1605-NW",
    featured: false,
    bestValue: false,
    createdAt: "2026-12-23T08:45:00Z",
  },
  {
    id: "hp-probook-450-g10-new",
    name: "HP ProBook 450 G10 Commercial Laptop",
    brand: "HP",
    model: "ProBook 450 G10",
    category: "New Laptops",
    condition: "New",
    processor: "Intel Core i5-1335U (13th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel Iris Xe Graphics",
    display: '15.6" Full HD IPS Anti-Glare',
    operatingSystem: "Windows 11 Pro",
    ports: "2x USB-C, 2x USB-A, HDMI 2.1, RJ-45 Ethernet",
    description:
      "Factory-new 15.6-inch commercial laptop with full numeric keypad, dual upgradeable RAM slots, and business security features. Tailored for corporate deployments and growing teams.",
    images: [
      "/images/prod-hp-elitebook.jpg",
      "/images/prod-asus-laptop.jpg",
    ],
    warranty: "1 Year Official HP Onsite Warranty",
    availability: "In Stock",
    sku: "NTM-HPP-450G10-NW",
    featured: false,
    bestValue: false,
    createdAt: "2026-12-22T16:20:00Z",
  },
  {
    id: "dell-optiplex-7090-desktop",
    name: "Dell OptiPlex 7090 Pro Business Desktop",
    brand: "Dell",
    model: "OptiPlex 7090 MT",
    category: "Desktop PCs",
    condition: "Refurbished",
    processor: "Intel Core i7-10700 (8-Core)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel UHD Graphics 630",
    display: "Tower Only (Supports Triple Display)",
    operatingSystem: "Windows 11 Pro",
    ports: "USB-C 3.2 Gen2, 5x USB-A, 2x DisplayPort 1.4, RJ-45",
    description:
      "Quiet, dependable enterprise mini-tower engineered for continuous office workloads, billing counters, software development, and multi-monitor desks. Tested under sustained load for complete reliability.",
    images: [
      "/images/prod-desktop-pc.jpg",
      "/images/prod-monitor.jpg",
    ],
    warranty: "6 Months NAMMA TECH MART Hardware Warranty",
    availability: "In Stock",
    sku: "NTM-DEL-7090-DT",
    featured: true,
    bestValue: true,
    createdAt: "2026-12-21T13:15:00Z",
  },
  {
    id: "lenovo-thinkcentre-m70t-desktop",
    name: "Lenovo ThinkCentre M70t Commercial Tower",
    brand: "Lenovo",
    model: "ThinkCentre M70t Gen 3",
    category: "Desktop PCs",
    condition: "New",
    processor: "Intel Core i5-12400 (12th Gen)",
    ram: "16GB DDR4",
    storage: "512GB NVMe SSD",
    graphics: "Intel UHD Graphics 730",
    display: "Tower Only (HDMI + Dual DisplayPort)",
    operatingSystem: "Windows 11 Pro",
    ports: "USB-C, 6x USB-A, HDMI 2.1, 2x DisplayPort, Gigabit LAN",
    description:
      "Brand-new Lenovo commercial desktop tower featuring 12th Gen 6-core desktop performance, whisper-quiet thermal design, and easy internal expansion for extra storage or discrete GPU upgrades.",
    images: [
      "/images/prod-desktop-pc.jpg",
      "/images/prod-ssd-ram.jpg",
    ],
    warranty: "1 Year Official Manufacturer Warranty",
    availability: "In Stock",
    sku: "NTM-LEN-M70T-DT",
    featured: false,
    bestValue: false,
    createdAt: "2026-12-20T17:45:00Z",
  },
  {
    id: "ntm-apex-rtx4060-gaming-pc",
    name: "Namma Apex Gaming Rig — RTX 4060 Edition",
    brand: "Custom Build",
    model: "Apex G4060",
    category: "Gaming PCs",
    condition: "New",
    processor: "AMD Ryzen 5 7600 (6-Core / 12-Thread)",
    ram: "32GB DDR5 5600MHz",
    storage: "1TB Gen4 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4060 8GB GDDR6",
    display: "Custom Mid-Tower PC (Tempered Glass)",
    operatingSystem: "Windows 11 Pro",
    ports: "USB-C, 6x USB 3.2, HDMI 2.1a, 3x DisplayPort 1.4a, 2.5G LAN",
    description:
      "Precision-assembled custom gaming and 3D rendering desktop featuring clean cable management, high-airflow mesh chassis, 80+ Bronze certified PSU, and burn-in stress verification before dispatch.",
    images: [
      "/images/prod-gaming-pc.jpg",
      "/images/prod-ssd-ram.jpg",
      "/images/prod-monitor.jpg",
    ],
    warranty: "3 Years Component Warranty + 1 Year Assembly Support",
    availability: "In Stock",
    sku: "NTM-GAM-4060-NW",
    featured: true,
    bestValue: false,
    createdAt: "2026-12-25T10:30:00Z",
  },
  {
    id: "ntm-titan-rtx4070-super-gaming-pc",
    name: "Namma Titan Creator & Gaming PC — RTX 4070 Super",
    brand: "Custom Build",
    model: "Titan G4070S",
    category: "Gaming PCs",
    condition: "New",
    processor: "Intel Core i7-14700K (20-Core)",
    ram: "32GB DDR5 6000MHz",
    storage: "2TB Gen4 NVMe SSD",
    graphics: "NVIDIA GeForce RTX 4070 Super 12GB",
    display: "240mm Liquid Cooled Tempered Glass Tower",
    operatingSystem: "Windows 11 Pro",
    ports: "USB-C 20Gbps, 8x USB-A, HDMI 2.1, 3x DisplayPort, Wi-Fi 6E",
    description:
      "Flagship 1440p/4K gaming and workstation tower built for Unreal Engine, DaVinci Resolve, Blender, and AAA ultra-settings gaming. Tuned fan curves and full thermal benchmark report included.",
    images: [
      "/images/prod-gaming-pc.jpg",
      "/images/prod-desktop-pc.jpg",
    ],
    warranty: "3 Years Component Warranty + 1 Year Assembly Support",
    availability: "Available on Order",
    sku: "NTM-GAM-4070S-NW",
    featured: false,
    bestValue: false,
    createdAt: "2026-12-24T19:00:00Z",
  },
  {
    id: "dell-ultrasharp-27-qhd-monitor",
    name: 'Dell UltraSharp 27" QHD IPS USB-C Monitor',
    brand: "Dell",
    model: "U2722DE",
    category: "Monitors",
    condition: "New",
    processor: "N/A (Display Hardware)",
    ram: "N/A",
    storage: "N/A",
    graphics: "2560 x 1440 QHD IPS (99% sRGB)",
    display: '27" InfinityEdge Anti-Glare IPS, 60Hz, Height/Pivot Stand',
    ports: "USB-C 90W Power Delivery, DisplayPort 1.4, HDMI, USB Hub, RJ-45",
    description:
      "Borderless 27-inch QHD workstation monitor with single-cable 90W USB-C laptop charging, built-in Ethernet hub, factory-calibrated colors, and ComfortView Plus low blue light technology.",
    images: [
      "/images/prod-monitor.jpg",
      "/images/prod-desktop-pc.jpg",
    ],
    warranty: "3 Years Official Dell Exchange Warranty",
    availability: "In Stock",
    sku: "NTM-MON-U2722-NW",
    featured: true,
    bestValue: false,
    createdAt: "2026-12-23T14:00:00Z",
  },
  {
    id: "hp-24-fhd-ips-office-monitor",
    name: 'HP E24 G4 24" Full HD Ergonomic Monitor',
    brand: "HP",
    model: "E24 G4",
    category: "Monitors",
    condition: "Refurbished",
    processor: "N/A (Display Hardware)",
    ram: "N/A",
    storage: "N/A",
    graphics: "1920 x 1080 FHD IPS Micro-Edge",
    display: '23.8" Full HD IPS, 4-Way Ergonomic Tilt/Swivel/Pivot Stand',
    ports: "HDMI 1.4, DisplayPort 1.2, VGA, 4x USB 3.2 Hub",
    description:
      "Clean zero-dead-pixel checked corporate monitor with full height, tilt, and portrait pivot ergonomics. Ideal secondary screen for coding, trading setups, and dual-monitor office desks.",
    images: [
      "/images/prod-monitor.jpg",
    ],
    warranty: "6 Months NAMMA TECH MART Warranty",
    availability: "In Stock",
    sku: "NTM-MON-E24G4-RF",
    featured: false,
    bestValue: true,
    createdAt: "2026-12-17T09:30:00Z",
  },
  {
    id: "pro-wireless-mechanical-keyboard-mouse",
    name: "Pro Tactile Wireless Mechanical Keyboard & Mouse Combo",
    brand: "Logitech / Keychron Series",
    model: "K-Pro Wireless Combo",
    category: "Accessories",
    condition: "New",
    processor: "N/A (Peripheral)",
    ram: "N/A",
    storage: "N/A",
    graphics: "Multi-Device Bluetooth 5.1 & 2.4GHz Wireless",
    display: "Aluminum Top Frame + Ergonomic 4000 DPI Mouse",
    ports: "USB-C Rechargeable + 2.4GHz Receiver",
    description:
      "Compact 75% aluminum-frame wireless mechanical keyboard paired with a silent ergonomic precision mouse. Effortlessly switches between up to 3 devices across Windows, macOS, and Linux.",
    images: [
      "/images/prod-keyboard-mouse.jpg",
    ],
    warranty: "1 Year Replacement Warranty",
    availability: "In Stock",
    sku: "NTM-ACC-KPMB-NW",
    featured: true,
    bestValue: true,
    createdAt: "2026-12-22T11:00:00Z",
  },
  {
    id: "samsung-1tb-nvme-ddr5-upgrade-kit",
    name: "NVMe Gen4 1TB SSD & 16GB DDR5 Upgrade Bundle",
    brand: "Samsung / Crucial",
    model: "Pro NVMe 1TB + 16GB DDR5",
    category: "Computer Components",
    condition: "New",
    processor: "PCIe 4.0 NVMe M.2 2280 Controller",
    ram: "16GB DDR5 4800MHz",
    storage: "1TB NVMe Gen4 SSD (Up to 7000 MB/s)",
    graphics: "N/A (Internal Component)",
    display: "Heatsink-Equipped M.2 + SO-DIMM / UDIMM Options",
    description:
      "Boost laptop or desktop responsiveness dramatically with genuine factory-sealed NVMe Gen4 solid-state storage and high-speed DDR5 memory modules. Free compatibility check available via WhatsApp.",
    images: [
      "/images/prod-ssd-ram.jpg",
    ],
    warranty: "3 Years Manufacturer Warranty",
    availability: "In Stock",
    sku: "NTM-CMP-NVME16-NW",
    featured: false,
    bestValue: true,
    createdAt: "2026-12-21T16:10:00Z",
  },
];

export function getAllProducts(): Product[] {
  return [...PRODUCTS].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getFeaturedProducts(): Product[] {
  return PRODUCTS.filter((p) => p.featured);
}

export function getLatestArrivals(limit = 8): Product[] {
  return getAllProducts().slice(0, limit);
}

export function getBestValueProducts(): Product[] {
  return PRODUCTS.filter((p) => p.bestValue);
}

export function getRefurbishedProducts(): Product[] {
  return PRODUCTS.filter(
    (p) => p.condition === "Refurbished" || p.condition === "Second-hand"
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  return PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      (p.category === product.category || p.brand === product.brand)
  ).slice(0, limit);
}

export function getFilterOptions(products: Product[]) {
  const unique = (vals: string[]) =>
    Array.from(new Set(vals.filter((v) => v && v !== "N/A"))).sort();

  return {
    categories: unique(products.map((p) => p.category)),
    brands: unique(products.map((p) => p.brand)),
    conditions: ["New", "Refurbished", "Second-hand"],
    processors: unique(
      products.map((p) => {
        if (p.processor.includes("Core Ultra")) return "Intel Core Ultra";
        if (p.processor.includes("Core i7")) return "Intel Core i7";
        if (p.processor.includes("Core i5")) return "Intel Core i5";
        if (p.processor.includes("Ryzen 5")) return "AMD Ryzen 5";
        return p.processor;
      })
    ),
    ram: unique(products.map((p) => p.ram)),
    storage: unique(products.map((p) => p.storage)),
    graphics: unique(
      products.map((p) => {
        if (p.graphics.includes("RTX 4070")) return "NVIDIA RTX 4070 Super";
        if (p.graphics.includes("RTX 4060")) return "NVIDIA RTX 4060";
        if (p.graphics.includes("Iris Xe")) return "Intel Iris Xe";
        if (p.graphics.includes("Arc")) return "Intel Arc";
        if (p.graphics.includes("UHD")) return "Intel UHD";
        return p.graphics;
      })
    ),
    availability: ["In Stock", "Limited Stock", "Available on Order"],
  };
}

export function filterProducts(
  products: Product[],
  filters: Partial<ProductFilterState>
): Product[] {
  const search = (filters.search ?? "").trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (search) {
      const haystack = [
        p.name,
        p.brand,
        p.model,
        p.category,
        p.condition,
        p.processor,
        p.ram,
        p.storage,
        p.graphics,
        p.sku,
      ]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(search)) return false;
    }

    if (filters.category && filters.category !== "All") {
      if (filters.category === "Laptops") {
        if (
          !["New Laptops", "Refurbished Laptops", "Second-hand Laptops"].includes(
            p.category
          )
        ) {
          return false;
        }
      } else if (p.category !== filters.category) {
        return false;
      }
    }

    if (filters.brand && filters.brand !== "All" && p.brand !== filters.brand) {
      return false;
    }

    if (
      filters.condition &&
      filters.condition !== "All" &&
      p.condition !== filters.condition
    ) {
      return false;
    }

    if (
      filters.processor &&
      filters.processor !== "All" &&
      !p.processor.toLowerCase().includes(filters.processor.toLowerCase())
    ) {
      return false;
    }

    if (filters.ram && filters.ram !== "All" && p.ram !== filters.ram) {
      return false;
    }

    if (
      filters.storage &&
      filters.storage !== "All" &&
      p.storage !== filters.storage
    ) {
      return false;
    }

    if (
      filters.graphics &&
      filters.graphics !== "All" &&
      !p.graphics.toLowerCase().includes(
        filters.graphics.replace("NVIDIA ", "").toLowerCase()
      )
    ) {
      return false;
    }

    if (
      filters.availability &&
      filters.availability !== "All" &&
      p.availability !== filters.availability
    ) {
      return false;
    }

    return true;
  });

  const sort = filters.sort ?? "latest";
  if (sort === "name-asc") {
    return [...filtered].sort((a, b) => a.name.localeCompare(b.name));
  }
  if (sort === "name-desc") {
    return [...filtered].sort((a, b) => b.name.localeCompare(a.name));
  }
  return [...filtered].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );
}
