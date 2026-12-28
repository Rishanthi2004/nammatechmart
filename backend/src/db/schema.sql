-- NAMMA TECH MART PostgreSQL Schema

CREATE TABLE IF NOT EXISTS categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  short_description TEXT NOT NULL DEFAULT '',
  subcategories TEXT[] NOT NULL DEFAULT '{}',
  image TEXT NOT NULL DEFAULT '/images/prod-dell-latitude.jpg',
  display_order INTEGER NOT NULL DEFAULT 1,
  enabled BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  sku TEXT NOT NULL UNIQUE,
  brand TEXT NOT NULL,
  model TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL,
  subcategory TEXT NOT NULL DEFAULT 'General',
  condition TEXT NOT NULL CHECK (condition IN ('New', 'Refurbished', 'Second-hand')),
  description TEXT NOT NULL DEFAULT '',
  images TEXT[] NOT NULL DEFAULT '{}',
  processor TEXT NOT NULL DEFAULT 'N/A',
  processor_generation TEXT NOT NULL DEFAULT 'N/A',
  ram TEXT NOT NULL DEFAULT 'N/A',
  storage_type TEXT NOT NULL DEFAULT 'N/A',
  storage_capacity TEXT NOT NULL DEFAULT 'N/A',
  display_size TEXT NOT NULL DEFAULT 'N/A',
  graphics TEXT NOT NULL DEFAULT 'N/A',
  operating_system TEXT NOT NULL DEFAULT 'N/A',
  battery_health TEXT NOT NULL DEFAULT 'N/A',
  keyboard_layout TEXT NOT NULL DEFAULT 'N/A',
  charger_availability TEXT NOT NULL DEFAULT 'N/A',
  ports TEXT NOT NULL DEFAULT '',
  stock_quantity INTEGER NOT NULL DEFAULT 0 CHECK (stock_quantity >= 0),
  availability TEXT NOT NULL DEFAULT 'In Stock' CHECK (availability IN ('In Stock', 'Limited Stock', 'Out of Stock', 'Available on Order')),
  storage_location TEXT NOT NULL DEFAULT 'Main Store',
  serial_number TEXT NOT NULL DEFAULT '',
  warranty_type TEXT NOT NULL DEFAULT 'Store Hardware Warranty',
  warranty_duration TEXT NOT NULL DEFAULT '6 Months',
  warranty_provider TEXT NOT NULL DEFAULT 'NAMMA TECH MART',
  warranty_description TEXT NOT NULL DEFAULT '',
  publish_status TEXT NOT NULL DEFAULT 'Published' CHECK (publish_status IN ('Published', 'Draft')),
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  best_value BOOLEAN NOT NULL DEFAULT FALSE,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  whatsapp_clicks INTEGER NOT NULL DEFAULT 0 CHECK (whatsapp_clicks >= 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Separate Internal-Only Pricing Table (Never queried or returned by public routes)
CREATE TABLE IF NOT EXISTS product_prices (
  product_id TEXT PRIMARY KEY REFERENCES products(id) ON DELETE CASCADE,
  purchase_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (purchase_price >= 0),
  selling_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (selling_price >= 0),
  offer_price NUMERIC(12, 2) NOT NULL DEFAULT 0 CHECK (offer_price >= 0),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS stock_movements (
  id TEXT PRIMARY KEY,
  product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  product_name TEXT NOT NULL,
  sku TEXT NOT NULL,
  type TEXT NOT NULL CHECK (type IN ('Add', 'Reduce', 'Adjustment')),
  quantity_delta INTEGER NOT NULL,
  previous_stock INTEGER NOT NULL CHECK (previous_stock >= 0),
  new_stock INTEGER NOT NULL CHECK (new_stock >= 0),
  reason TEXT NOT NULL DEFAULT '',
  performed_by TEXT NOT NULL DEFAULT 'System',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS offers (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL CHECK (type IN ('Hero Offer Banner', 'Partner Strip Offer', 'Spotlight Deal')),
  badge_text TEXT NOT NULL DEFAULT 'OFFER',
  title TEXT NOT NULL,
  highlight_text TEXT NOT NULL DEFAULT '',
  subtitle TEXT NOT NULL DEFAULT '',
  validity_label TEXT NOT NULL DEFAULT 'Limited Time Offer',
  cta_label TEXT NOT NULL DEFAULT 'Explore Now',
  cta_href TEXT NOT NULL DEFAULT '/offers',
  whatsapp_message TEXT NOT NULL DEFAULT '',
  image TEXT NOT NULL DEFAULT '/images/hero-tech.jpg',
  color_theme TEXT NOT NULL DEFAULT 'orange' CHECK (color_theme IN ('orange', 'blue', 'emerald', 'purple')),
  display_order INTEGER NOT NULL DEFAULT 1,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS banners (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  cta_label TEXT NOT NULL DEFAULT 'Explore Offers',
  cta_href TEXT NOT NULL DEFAULT '/offers',
  desktop_image TEXT NOT NULL DEFAULT '/images/hero-tech.jpg',
  mobile_image TEXT NOT NULL DEFAULT '/images/prod-asus-laptop.jpg',
  display_order INTEGER NOT NULL DEFAULT 1,
  active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS whatsapp_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  country_code TEXT NOT NULL DEFAULT '91',
  business_number TEXT NOT NULL DEFAULT '98XXXXXXXX',
  default_message TEXT NOT NULL DEFAULT '',
  product_template TEXT NOT NULL DEFAULT '',
  button_text TEXT NOT NULL DEFAULT 'Enquire on WhatsApp',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS contact_settings (
  id INTEGER PRIMARY KEY DEFAULT 1 CHECK (id = 1),
  page_title TEXT NOT NULL DEFAULT 'Contact NAMMA TECH MART',
  page_subtitle TEXT NOT NULL DEFAULT '',
  support_title TEXT NOT NULL DEFAULT 'Direct WhatsApp Support',
  support_description TEXT NOT NULL DEFAULT '',
  email TEXT NOT NULL DEFAULT 'sales@nammatechmart.com',
  phone_display TEXT NOT NULL DEFAULT '+91 98XXX XXXXX',
  address TEXT NOT NULL DEFAULT 'SP Road Tech Plaza, Bengaluru, Karnataka 560002',
  working_hours TEXT NOT NULL DEFAULT 'Mon – Sat: 10:00 AM – 8:00 PM',
  google_maps_url TEXT NOT NULL DEFAULT '',
  instagram_url TEXT NOT NULL DEFAULT 'https://instagram.com',
  facebook_url TEXT NOT NULL DEFAULT 'https://facebook.com',
  youtube_url TEXT NOT NULL DEFAULT 'https://youtube.com',
  linkedin_url TEXT NOT NULL DEFAULT 'https://linkedin.com',
  announcement_text TEXT NOT NULL DEFAULT '',
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS admin_users (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('Super Admin', 'Catalog Manager', 'Inventory Staff', 'Pricing Analyst')),
  active BOOLEAN NOT NULL DEFAULT TRUE,
  last_login TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS whatsapp_click_events (
  id SERIAL PRIMARY KEY,
  product_id TEXT REFERENCES products(id) ON DELETE SET NULL,
  category TEXT NOT NULL DEFAULT 'General',
  source TEXT NOT NULL DEFAULT 'product_card',
  clicked_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_products_category ON products(category);
CREATE INDEX IF NOT EXISTS idx_products_condition ON products(condition);
CREATE INDEX IF NOT EXISTS idx_products_publish_active ON products(publish_status, active);
CREATE INDEX IF NOT EXISTS idx_click_events_clicked_at ON whatsapp_click_events(clicked_at);
