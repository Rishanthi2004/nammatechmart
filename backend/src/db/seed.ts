import bcrypt from "bcryptjs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";
import { initializeSchema } from "./init.js";

const __filename = fileURLToPath(import.meta.url);

export async function seedDatabase(): Promise<void> {
  await initializeSchema();

  const client = await pool.connect();
  try {
    await client.query("BEGIN");

    // 1. Seed Categories
    const categories = [
      {
        id: "cat-new-laptops",
        name: "New Laptops",
        slug: "new-laptops",
        shortDescription: "Factory-sealed business & ultrabook models",
        subcategories: ["Business Ultrabooks", "Creator OLED", "Student Laptops"],
        image: "/images/prod-asus-laptop.jpg",
        displayOrder: 1,
      },
      {
        id: "cat-refurb-laptops",
        name: "Refurbished Laptops",
        slug: "refurbished-laptops",
        shortDescription: "40-point tested enterprise laptops with warranty",
        subcategories: ["Dell Latitude", "HP EliteBook", "Lenovo ThinkPad"],
        image: "/images/prod-hp-elitebook.jpg",
        displayOrder: 2,
      },
      {
        id: "cat-secondhand-laptops",
        name: "Second-hand Laptops",
        slug: "second-hand-laptops",
        shortDescription: "Value pre-owned systems verified by technicians",
        subcategories: ["Grade-A Pre-owned", "Carbon Series"],
        image: "/images/prod-lenovo-thinkpad.jpg",
        displayOrder: 3,
      },
      {
        id: "cat-desktops",
        name: "Desktop PCs",
        slug: "desktop-pcs",
        shortDescription: "Compact office & commercial workstation towers",
        subcategories: ["Commercial Mini-Towers", "Workstations"],
        image: "/images/prod-desktop-pc.jpg",
        displayOrder: 4,
      },
      {
        id: "cat-gaming-pcs",
        name: "Gaming PCs",
        slug: "gaming-pcs",
        shortDescription: "High-FPS custom rigs with RTX & Ryzen power",
        subcategories: ["RTX 4060 Builds", "RTX 4070 Super Builds"],
        image: "/images/prod-gaming-pc.jpg",
        displayOrder: 5,
      },
      {
        id: "cat-monitors",
        name: "Monitors",
        slug: "monitors",
        shortDescription: "FHD, QHD & 4K IPS displays for studio & work",
        subcategories: ["QHD IPS Displays", "FHD Office Monitors"],
        image: "/images/prod-monitor.jpg",
        displayOrder: 6,
      },
      {
        id: "cat-accessories",
        name: "Accessories",
        slug: "accessories",
        shortDescription: "Mechanical keyboards, ergonomic mice & docks",
        subcategories: ["Keyboards & Mice", "USB-C Docks", "Laptop Bags"],
        image: "/images/prod-keyboard-mouse.jpg",
        displayOrder: 7,
      },
      {
        id: "cat-components",
        name: "Computer Components",
        slug: "computer-components",
        shortDescription: "NVMe Gen4 SSDs, DDR4/DDR5 RAM & upgrades",
        subcategories: ["NVMe SSDs", "DDR4 & DDR5 RAM"],
        image: "/images/prod-ssd-ram.jpg",
        displayOrder: 8,
      },
    ];

    for (const c of categories) {
      await client.query(
        `INSERT INTO categories (id, name, slug, short_description, subcategories, image, display_order, enabled)
         VALUES ($1, $2, $3, $4, $5, $6, $7, TRUE)
         ON CONFLICT (id) DO NOTHING`,
        [c.id, c.name, c.slug, c.shortDescription, c.subcategories, c.image, c.displayOrder]
      );
    }

    // 2. Seed Products + Separate Internal Pricing
    const products = [
      {
        id: "dell-latitude-5430-i5-12th",
        name: "Dell Latitude 5430 Business Laptop",
        sku: "NTM-DEL-5430-RF",
        brand: "Dell",
        model: "Latitude 5430",
        category: "Refurbished Laptops",
        subcategory: "Enterprise Ultrabook",
        condition: "Refurbished",
        description:
          "Enterprise-grade 14-inch business ultrabook engineered for office productivity and multitasking. Professionally refurbished with 40-point diagnostic verification.",
        images: [
          "/images/prod-dell-latitude.jpg",
          "/images/refurbished-laptops.jpg",
          "/images/prod-hp-elitebook.jpg",
        ],
        processor: "Intel Core i5-1235U (12th Gen)",
        processorGeneration: "12th Gen",
        ram: "16GB DDR4",
        storageType: "NVMe M.2 SSD",
        storageCapacity: "512GB NVMe SSD",
        displaySize: '14" Full HD (1920x1080) Anti-Glare IPS',
        graphics: "Intel Iris Xe Graphics",
        operatingSystem: "Windows 11 Pro (Licensed)",
        batteryHealth: "88% Original Capacity",
        keyboardLayout: "US Backlit Chiclet",
        chargerAvailability: "Original 65W Type-C Included",
        ports: "2x Thunderbolt 4, 2x USB 3.2, HDMI 2.0, RJ-45 Ethernet",
        stockQuantity: 11,
        availability: "In Stock",
        storageLocation: "Rack A1 - Shelf 2",
        serialNumber: "SN-DL5430-88412",
        warrantyType: "Store Hardware Warranty",
        warrantyDuration: "6 Months",
        warrantyProvider: "NAMMA TECH MART",
        warrantyDescription: "6 Months NAMMA TECH MART Hardware Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: true,
        whatsappClicks: 148,
        purchasePrice: 28500,
        sellingPrice: 37500,
        offerPrice: 35900,
      },
      {
        id: "hp-elitebook-840-g8-i7",
        name: "HP EliteBook 840 G8 Ultrabook",
        sku: "NTM-HPE-840G8-RF",
        brand: "HP",
        model: "EliteBook 840 G8",
        category: "Refurbished Laptops",
        subcategory: "Executive Ultrabook",
        condition: "Refurbished",
        description:
          "CNC-aluminum chassis with Bang & Olufsen audio, backlit keyboard, and rapid-charge battery for executives and developers.",
        images: ["/images/prod-hp-elitebook.jpg", "/images/refurbished-laptops.jpg"],
        processor: "Intel Core i7-1165G7 (11th Gen)",
        processorGeneration: "11th Gen",
        ram: "16GB DDR4",
        storageType: "NVMe M.2 SSD",
        storageCapacity: "512GB NVMe SSD",
        displaySize: '14" Full HD IPS 400-Nit Narrow Bezel',
        graphics: "Intel Iris Xe Graphics",
        operatingSystem: "Windows 11 Pro (Licensed)",
        batteryHealth: "91% Original Capacity",
        keyboardLayout: "US Spill-Resistant Backlit",
        chargerAvailability: "Original 65W HP Smart Adapter",
        ports: "2x Thunderbolt 4, 2x USB-A 3.1, HDMI 2.0, Audio Jack",
        stockQuantity: 7,
        availability: "In Stock",
        storageLocation: "Rack A1 - Shelf 4",
        serialNumber: "SN-HP840G8-41209",
        warrantyType: "Store Hardware Warranty",
        warrantyDuration: "6 Months",
        warrantyProvider: "NAMMA TECH MART",
        warrantyDescription: "6 Months NAMMA TECH MART Hardware Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: true,
        whatsappClicks: 132,
        purchasePrice: 31000,
        sellingPrice: 41000,
        offerPrice: 38900,
      },
      {
        id: "lenovo-thinkpad-t14-gen2",
        name: "Lenovo ThinkPad T14 Gen 2 Enterprise",
        sku: "NTM-LEN-T14G2-RF",
        brand: "Lenovo",
        model: "ThinkPad T14 Gen 2",
        category: "Refurbished Laptops",
        subcategory: "ThinkPad Series",
        condition: "Refurbished",
        description:
          "MIL-STD-810H durability paired with ThinkPad tactile keyboard and thermal stability.",
        images: ["/images/prod-lenovo-thinkpad.jpg", "/images/refurbished-laptops.jpg"],
        processor: "Intel Core i5-1145G7 (11th Gen)",
        processorGeneration: "11th Gen",
        ram: "16GB DDR4",
        storageType: "NVMe M.2 SSD",
        storageCapacity: "512GB NVMe SSD",
        displaySize: '14" Full HD Anti-Glare IPS',
        graphics: "Intel Iris Xe Graphics",
        operatingSystem: "Windows 11 Pro",
        batteryHealth: "86% Original Capacity",
        keyboardLayout: "ThinkPad US Backlit",
        chargerAvailability: "Original 65W USB-C Included",
        ports: "2x Thunderbolt 4, 2x USB-A 3.2, HDMI 2.0, RJ-45, MicroSD",
        stockQuantity: 2,
        availability: "Limited Stock",
        storageLocation: "Rack A2 - Shelf 1",
        serialNumber: "SN-LNT14-77521",
        warrantyType: "Store Hardware Warranty",
        warrantyDuration: "6 Months",
        warrantyProvider: "NAMMA TECH MART",
        warrantyDescription: "6 Months NAMMA TECH MART Hardware Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: true,
        whatsappClicks: 94,
        purchasePrice: 25500,
        sellingPrice: 34500,
        offerPrice: 32900,
      },
      {
        id: "asus-zenbook-14-oled-new",
        name: "ASUS Zenbook 14 OLED Evo",
        sku: "NTM-ASU-UX3405-NW",
        brand: "ASUS",
        model: "Zenbook 14 UX3405",
        category: "New Laptops",
        subcategory: "Creator Ultrabook",
        condition: "New",
        description:
          "Brand-new factory-sealed ASUS Zenbook 14 OLED featuring a 120Hz 2.8K OLED panel and AI-ready Core Ultra architecture.",
        images: ["/images/prod-asus-laptop.jpg", "/images/prod-hp-elitebook.jpg"],
        processor: "Intel Core Ultra 7 155H",
        processorGeneration: "Core Ultra Series 1",
        ram: "16GB LPDDR5X",
        storageType: "NVMe PCIe 4.0 SSD",
        storageCapacity: "1TB NVMe PCIe 4.0 SSD",
        displaySize: '14" 2.8K OLED 120Hz HDR Display',
        graphics: "Intel Arc Graphics",
        operatingSystem: "Windows 11 Home (Licensed)",
        batteryHealth: "100% Brand New",
        keyboardLayout: "US Backlit ErgoSense",
        chargerAvailability: "Original Boxed 65W USB-C",
        ports: "2x Thunderbolt 4, 1x USB 3.2 Gen 1 Type-A, HDMI 2.1",
        stockQuantity: 5,
        availability: "In Stock",
        storageLocation: "Vault B1 - Sealed",
        serialNumber: "SN-ASUX34-90122",
        warrantyType: "Manufacturer Warranty",
        warrantyDuration: "1 Year",
        warrantyProvider: "ASUS India",
        warrantyDescription: "1 Year Official Manufacturer Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: false,
        whatsappClicks: 117,
        purchasePrice: 79000,
        sellingPrice: 92500,
        offerPrice: 89900,
      },
      {
        id: "dell-optiplex-7090-desktop",
        name: "Dell OptiPlex 7090 Pro Business Desktop",
        sku: "NTM-DEL-7090-DT",
        brand: "Dell",
        model: "OptiPlex 7090 MT",
        category: "Desktop PCs",
        subcategory: "Commercial Mini-Tower",
        condition: "Refurbished",
        description:
          "Quiet enterprise mini-tower built for office workloads, multi-monitor desks, and continuous billing operations.",
        images: ["/images/prod-desktop-pc.jpg", "/images/prod-monitor.jpg"],
        processor: "Intel Core i7-10700 (8-Core)",
        processorGeneration: "10th Gen",
        ram: "16GB DDR4",
        storageType: "NVMe M.2 SSD",
        storageCapacity: "512GB NVMe SSD",
        displaySize: "Tower Only (Supports Triple Display)",
        graphics: "Intel UHD Graphics 630",
        operatingSystem: "Windows 11 Pro",
        batteryHealth: "N/A",
        keyboardLayout: "N/A",
        chargerAvailability: "Power Cord Included",
        ports: "USB-C 3.2 Gen2, 5x USB-A, 2x DisplayPort 1.4, RJ-45",
        stockQuantity: 8,
        availability: "In Stock",
        storageLocation: "Bay C2 - Floor",
        serialNumber: "SN-OP7090-66120",
        warrantyType: "Store Hardware Warranty",
        warrantyDuration: "6 Months",
        warrantyProvider: "NAMMA TECH MART",
        warrantyDescription: "6 Months NAMMA TECH MART Hardware Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: true,
        whatsappClicks: 81,
        purchasePrice: 22000,
        sellingPrice: 29500,
        offerPrice: 27900,
      },
      {
        id: "ntm-apex-rtx4060-gaming-pc",
        name: "Namma Apex Gaming Rig — RTX 4060 Edition",
        sku: "NTM-GAM-4060-NW",
        brand: "Custom Build",
        model: "Apex G4060",
        category: "Gaming PCs",
        subcategory: "Custom Gaming Desktop",
        condition: "New",
        description:
          "Precision-assembled custom gaming desktop with Ryzen 5 7600, 32GB DDR5, and RTX 4060 8GB graphics.",
        images: ["/images/prod-gaming-pc.jpg", "/images/prod-ssd-ram.jpg"],
        processor: "AMD Ryzen 5 7600 (6-Core / 12-Thread)",
        processorGeneration: "Ryzen 7000 Series",
        ram: "32GB DDR5 5600MHz",
        storageType: "NVMe PCIe 4.0 SSD",
        storageCapacity: "1TB Gen4 NVMe SSD",
        displaySize: "Custom Mid-Tower PC (Tempered Glass)",
        graphics: "NVIDIA GeForce RTX 4060 8GB GDDR6",
        operatingSystem: "Windows 11 Pro",
        batteryHealth: "N/A",
        keyboardLayout: "N/A",
        chargerAvailability: "650W 80+ Bronze PSU",
        ports: "USB-C, 6x USB 3.2, HDMI 2.1a, 3x DisplayPort 1.4a, 2.5G LAN",
        stockQuantity: 3,
        availability: "In Stock",
        storageLocation: "Showroom Build Zone",
        serialNumber: "SN-APX4060-11890",
        warrantyType: "Component + Assembly Warranty",
        warrantyDuration: "3 Years",
        warrantyProvider: "Manufacturer + NAMMA TECH MART",
        warrantyDescription: "3 Years Component Warranty + 1 Year Assembly Support",
        publishStatus: "Published",
        featured: true,
        bestValue: false,
        whatsappClicks: 164,
        purchasePrice: 68500,
        sellingPrice: 82000,
        offerPrice: 78900,
      },
      {
        id: "dell-ultrasharp-27-qhd-monitor",
        name: 'Dell UltraSharp 27" QHD IPS USB-C Monitor',
        sku: "NTM-MON-U2722-NW",
        brand: "Dell",
        model: "U2722DE",
        category: "Monitors",
        subcategory: "QHD Hub Monitors",
        condition: "New",
        description:
          "Borderless 27-inch QHD workstation monitor with 90W USB-C charging and built-in Ethernet hub.",
        images: ["/images/prod-monitor.jpg"],
        processor: "N/A",
        processorGeneration: "N/A",
        ram: "N/A",
        storageType: "N/A",
        storageCapacity: "N/A",
        displaySize: '27" InfinityEdge Anti-Glare IPS, 60Hz',
        graphics: "2560 x 1440 QHD IPS (99% sRGB)",
        operatingSystem: "N/A",
        batteryHealth: "N/A",
        keyboardLayout: "N/A",
        chargerAvailability: "90W USB-C PD + Power Cable",
        ports: "USB-C 90W Power Delivery, DisplayPort 1.4, HDMI, USB Hub, RJ-45",
        stockQuantity: 6,
        availability: "In Stock",
        storageLocation: "Rack D1 - Display Zone",
        serialNumber: "SN-U2722-55821",
        warrantyType: "Manufacturer Exchange Warranty",
        warrantyDuration: "3 Years",
        warrantyProvider: "Dell India",
        warrantyDescription: "3 Years Official Dell Exchange Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: false,
        whatsappClicks: 76,
        purchasePrice: 27000,
        sellingPrice: 33500,
        offerPrice: 31900,
      },
      {
        id: "pro-wireless-mechanical-keyboard-mouse",
        name: "Pro Tactile Wireless Mechanical Keyboard & Mouse Combo",
        sku: "NTM-ACC-KPMB-NW",
        brand: "Logitech / Keychron Series",
        model: "K-Pro Wireless Combo",
        category: "Accessories",
        subcategory: "Keyboards & Mice",
        condition: "New",
        description:
          "Compact 75% aluminum wireless mechanical keyboard paired with silent 4000 DPI ergonomic wireless mouse.",
        images: ["/images/prod-keyboard-mouse.jpg"],
        processor: "N/A",
        processorGeneration: "N/A",
        ram: "N/A",
        storageType: "N/A",
        storageCapacity: "N/A",
        displaySize: "Aluminum Top Frame + Ergonomic 4000 DPI Mouse",
        graphics: "Multi-Device Bluetooth 5.1 & 2.4GHz Wireless",
        operatingSystem: "Windows / macOS / Linux",
        batteryHealth: "Rechargeable Li-ion",
        keyboardLayout: "75% Mechanical Tactile",
        chargerAvailability: "USB-C Braided Cable Included",
        ports: "USB-C Rechargeable + 2.4GHz Receiver",
        stockQuantity: 14,
        availability: "In Stock",
        storageLocation: "Shelf E3 - Peripherals",
        serialNumber: "SN-KPMB-90412",
        warrantyType: "Replacement Warranty",
        warrantyDuration: "1 Year",
        warrantyProvider: "NAMMA TECH MART",
        warrantyDescription: "1 Year Replacement Warranty",
        publishStatus: "Published",
        featured: true,
        bestValue: true,
        whatsappClicks: 62,
        purchasePrice: 4200,
        sellingPrice: 5900,
        offerPrice: 5490,
      },
      {
        id: "samsung-1tb-nvme-ddr5-upgrade-kit",
        name: "NVMe Gen4 1TB SSD & 16GB DDR5 Upgrade Bundle",
        sku: "NTM-CMP-NVME16-NW",
        brand: "Samsung / Crucial",
        model: "Pro NVMe 1TB + 16GB DDR5",
        category: "Computer Components",
        subcategory: "SSD & RAM Kits",
        condition: "New",
        description:
          "Factory-sealed 1TB Gen4 NVMe M.2 SSD paired with 16GB DDR5 memory for rapid laptop/desktop upgrades.",
        images: ["/images/prod-ssd-ram.jpg"],
        processor: "PCIe 4.0 NVMe M.2 2280 Controller",
        processorGeneration: "Gen4",
        ram: "16GB DDR5 4800MHz",
        storageType: "M.2 2280 NVMe SSD",
        storageCapacity: "1TB NVMe Gen4 SSD (Up to 7000 MB/s)",
        displaySize: "Heatsink-Equipped M.2 + SO-DIMM / UDIMM Options",
        graphics: "N/A",
        operatingSystem: "Universal",
        batteryHealth: "N/A",
        keyboardLayout: "N/A",
        chargerAvailability: "N/A",
        ports: "M.2 PCIe 4.0 x4",
        stockQuantity: 2,
        availability: "Limited Stock",
        storageLocation: "Cabinet F1 - Components",
        serialNumber: "SN-NVME16-22910",
        warrantyType: "Manufacturer Warranty",
        warrantyDuration: "3 Years",
        warrantyProvider: "Samsung / Crucial",
        warrantyDescription: "3 Years Manufacturer Warranty",
        publishStatus: "Published",
        featured: false,
        bestValue: true,
        whatsappClicks: 49,
        purchasePrice: 8900,
        sellingPrice: 11800,
        offerPrice: 10900,
      },
    ];

    for (const p of products) {
      await client.query(
        `INSERT INTO products (
          id, name, sku, brand, model, category, subcategory, condition, description, images,
          processor, processor_generation, ram, storage_type, storage_capacity, display_size,
          graphics, operating_system, battery_health, keyboard_layout, charger_availability, ports,
          stock_quantity, availability, storage_location, serial_number,
          warranty_type, warranty_duration, warranty_provider, warranty_description,
          publish_status, featured, best_value, active, whatsapp_clicks
        ) VALUES (
          $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
          $11,$12,$13,$14,$15,$16,
          $17,$18,$19,$20,$21,$22,
          $23,$24,$25,$26,
          $27,$28,$29,$30,
          $31,$32,$33,TRUE,$34
        ) ON CONFLICT (id) DO NOTHING`,
        [
          p.id, p.name, p.sku, p.brand, p.model, p.category, p.subcategory, p.condition, p.description, p.images,
          p.processor, p.processorGeneration, p.ram, p.storageType, p.storageCapacity, p.displaySize,
          p.graphics, p.operatingSystem, p.batteryHealth, p.keyboardLayout, p.chargerAvailability, p.ports,
          p.stockQuantity, p.availability, p.storageLocation, p.serialNumber,
          p.warrantyType, p.warrantyDuration, p.warrantyProvider, p.warrantyDescription,
          p.publishStatus, p.featured, p.bestValue, p.whatsappClicks,
        ]
      );

      await client.query(
        `INSERT INTO product_prices (product_id, purchase_price, selling_price, offer_price)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (product_id) DO NOTHING`,
        [p.id, p.purchasePrice, p.sellingPrice, p.offerPrice]
      );
    }

    // 3. Seed Offers
    const offers = [
      {
        id: "off-1",
        type: "Hero Offer Banner",
        badgeText: "YEAR-END TECH UPGRADE",
        title: "SMART TECH SAVINGS.",
        highlightText: "EXCHANGE BONUS + FLEXIBLE EMI*",
        subtitle: "Upgrade to certified Dell Latitude, HP EliteBook & ThinkPad laptops.",
        validityLabel: "Valid till 31st Dec'26",
        ctaLabel: "Explore Laptop Offers",
        ctaHref: "/laptops",
        whatsappMessage: "Hi NAMMA TECH MART, I would like to know about the Year-End Tech Upgrade offers on laptops.",
        image: "/images/refurbished-laptops.jpg",
        colorTheme: "orange",
        displayOrder: 1,
      },
      {
        id: "off-2",
        type: "Partner Strip Offer",
        badgeText: "NTM+",
        title: "PARTNER OFFER",
        highlightText: "Up to 10% Instant Benefits*",
        subtitle: "on Select Bank Cards, UPI & Exchange Upgrades",
        validityLabel: "Valid till 31st Dec'26",
        ctaLabel: "Claim Offer",
        ctaHref: "/offers",
        whatsappMessage: "Hi NAMMA TECH MART, please share details on the current card/UPI and exchange offers.",
        image: "/images/hero-tech.jpg",
        colorTheme: "orange",
        displayOrder: 2,
      },
      {
        id: "off-3",
        type: "Spotlight Deal",
        badgeText: "Best Value",
        title: "Enterprise Latitude & EliteBook Deals",
        highlightText: "40-Point Tested + 6 Months Warranty",
        subtitle: "Certified corporate laptops ready for daily work.",
        validityLabel: "In Stock Now",
        ctaLabel: "Explore Now",
        ctaHref: "/laptops?condition=Refurbished",
        whatsappMessage: "Hi NAMMA TECH MART, please share available Enterprise Latitude and EliteBook deals.",
        image: "/images/prod-dell-latitude.jpg",
        colorTheme: "orange",
        displayOrder: 3,
      },
    ];

    for (const o of offers) {
      await client.query(
        `INSERT INTO offers (id, type, badge_text, title, highlight_text, subtitle, validity_label, cta_label, cta_href, whatsapp_message, image, color_theme, display_order, active)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,TRUE)
         ON CONFLICT (id) DO NOTHING`,
        [o.id, o.type, o.badgeText, o.title, o.highlightText, o.subtitle, o.validityLabel, o.ctaLabel, o.ctaHref, o.whatsappMessage, o.image, o.colorTheme, o.displayOrder]
      );
    }

    // 4. Seed Banners
    await client.query(
      `INSERT INTO banners (id, title, description, cta_label, cta_href, desktop_image, mobile_image, display_order, active)
       VALUES
         ('ban-1', 'SMART TECH SAVINGS. CERTIFIED QUALITY.', 'Upgrade to business-grade Dell Latitude, HP EliteBook, and ThinkPad laptops.', 'Explore Laptop Offers', '/laptops', '/images/refurbished-laptops.jpg', '/images/prod-dell-latitude.jpg', 1, TRUE),
         ('ban-2', 'BUILD SMART. PERFORM MORE.', 'Bundle custom Desktop PCs or RTX Gaming Rigs with 27-inch QHD monitors.', 'Explore Gaming & Desktops', '/gaming-pcs', '/images/hero-tech.jpg', '/images/prod-gaming-pc.jpg', 2, TRUE)
       ON CONFLICT (id) DO NOTHING`
    );

    // 5. Seed WhatsApp Settings
    await client.query(
      `INSERT INTO whatsapp_settings (id, country_code, business_number, default_message, product_template, button_text)
       VALUES (
         1,
         '91',
         '98XXXXXXXX',
         'Hi NAMMA TECH MART,\n\nI am looking for a computer/product recommendation.\nPlease assist me with available options and specifications.\n\nThank you.',
         'Hi NAMMA TECH MART,\n\nI am interested in this product.\n\nProduct: [Product Name]\nProduct ID: [SKU]\nCondition: [Condition]\nProduct Link: [Product URL]\n\nPlease share the product details and best available price.\n\nThank you.',
         'Enquire on WhatsApp'
       ) ON CONFLICT (id) DO NOTHING`
    );

    // 5b. Seed Contact Settings
    await client.query(
      `INSERT INTO contact_settings (
         id, page_title, page_subtitle, support_title, support_description,
         email, phone_display, address, working_hours, google_maps_url,
         instagram_url, facebook_url, youtube_url, linkedin_url, announcement_text
       ) VALUES (
         1,
         'Contact NAMMA TECH MART',
         'Have a question about specifications, bulk office orders, custom gaming builds, or refurbished laptop availability? Reach out directly to our team.',
         'Direct WhatsApp Support',
         'Chat with our hardware specialists for live stock confirmation, real product photos, and best available pricing.',
         'sales@nammatechmart.com',
         '+91 98XXX XXXXX',
         'SP Road Tech Plaza, Bengaluru, Karnataka 560002',
         'Mon – Sat: 10:00 AM – 8:00 PM',
         '',
         'https://instagram.com',
         'https://facebook.com',
         'https://youtube.com',
         'https://linkedin.com',
         'Welcome to NAMMA TECH MART — Quality-Checked New, Refurbished & Second-Hand Laptops, Desktops & Accessories'
       ) ON CONFLICT (id) DO NOTHING`
    );

    // 6. Seed Default Super Admin User (hashed with bcryptjs)
    const demoPassHash = await bcrypt.hash("Demo@2026", 10);
    await client.query(
      `INSERT INTO admin_users (id, name, email, password_hash, role, active)
       VALUES
         ('usr-1', 'Arjun Menon', 'admin@nammatechmart.com', $1, 'Super Admin', TRUE),
         ('usr-2', 'Priya Nair', 'catalog@nammatechmart.com', $1, 'Catalog Manager', TRUE),
         ('usr-3', 'Karthik Rao', 'inventory@nammatechmart.com', $1, 'Inventory Staff', TRUE)
       ON CONFLICT (email) DO NOTHING`,
      [demoPassHash]
    );

    await client.query("COMMIT");
    console.log("PostgreSQL seed completed successfully.");
  } catch (err) {
    await client.query("ROLLBACK");
    throw err;
  } finally {
    client.release();
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  seedDatabase()
    .then(() => pool.end())
    .catch((err) => {
      console.error("Failed to seed PostgreSQL database:", err);
      process.exit(1);
    });
}
