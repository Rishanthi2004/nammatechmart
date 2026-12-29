export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "91XXXXXXXXXX";

export const SITE_CONFIG = {
  brandName: "NAMMA TECH MART",
  tagline: "BUY SMART. SAVE MORE.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://nammatechmart.com",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappDisplay: "+91 98XXX XXXXX",
  email: "sales@nammatechmart.com",
  address: "SP Road Tech Plaza, Bengaluru, Karnataka 560002",
  workingHours: "Mon – Sat: 10:00 AM – 8:00 PM",
  announcementText:
    "Welcome to NAMMA TECH MART — Quality-Checked New, Refurbished & Second-Hand Laptops, Desktops & Accessories",
  social: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    youtube: "https://youtube.com",
    linkedin: "https://linkedin.com",
  },
} as const;
