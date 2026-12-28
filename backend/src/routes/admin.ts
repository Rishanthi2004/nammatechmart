import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db/pool.js";
import {
  requireAdminAuth,
  requireSuperAdmin,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

export const adminRouter = Router();

adminRouter.use(requireAdminAuth);

// --- Image Upload (Base64 Data URL -> /uploads) ---
adminRouter.post("/upload", async (req, res, next) => {
  try {
    const { filename = "image", dataUrl } = (req.body ?? {}) as {
      filename?: string;
      dataUrl?: string;
    };
    if (!dataUrl || typeof dataUrl !== "string") {
      res.status(400).json({ error: "Image dataUrl is required." });
      return;
    }

    const match = /^data:(image\/(?:png|jpeg|jpg|webp|avif));base64,([A-Za-z0-9+/=]+)$/i.exec(
      dataUrl.trim()
    );
    if (!match) {
      res.status(400).json({ error: "Unsupported image format. Use PNG, JPG, WEBP, or AVIF." });
      return;
    }

    const mime = match[1].toLowerCase();
    const ext = mime === "image/jpeg" || mime === "image/jpg" ? "jpg" : mime.split("/")[1];
    const safeBase =
      String(filename)
        .replace(/\.[^.]+$/, "")
        .toLowerCase()
        .replace(/[^a-z0-9_-]+/g, "-")
        .replace(/^-|-$/g, "")
        .slice(0, 40) || "asset";
    const storedName = `${safeBase}-${Date.now().toString(36)}.${ext}`;
    const uploadsDir = path.join(process.cwd(), "uploads");
    fs.mkdirSync(uploadsDir, { recursive: true });
    fs.writeFileSync(path.join(uploadsDir, storedName), Buffer.from(match[2], "base64"));

    const hostUrl =
      process.env.PUBLIC_BACKEND_URL || `${req.protocol}://${req.get("host")}`;
    res.status(201).json({
      url: `${hostUrl.replace(/\/$/, "")}/uploads/${storedName}`,
      filename: storedName,
    });
  } catch (err) {
    next(err);
  }
});

// --- Dashboard Summary ---
adminRouter.get("/dashboard", async (_req, res, next) => {
  try {
    const [productsRes, categoriesRes] = await Promise.all([
      pool.query(`
        SELECT
          COUNT(*)::int AS total_products,
          COUNT(*) FILTER (WHERE availability IN ('In Stock', 'Limited Stock'))::int AS available_products,
          COUNT(*) FILTER (WHERE availability = 'Out of Stock' OR stock_quantity = 0)::int AS out_of_stock,
          COUNT(*) FILTER (WHERE publish_status = 'Draft')::int AS draft_products,
          COUNT(*) FILTER (WHERE featured = TRUE)::int AS featured_products,
          COALESCE(SUM(whatsapp_clicks), 0)::int AS whatsapp_clicks
        FROM products
      `),
      pool.query(`SELECT COUNT(*)::int AS total_categories FROM categories`),
    ]);

    res.json({
      stats: {
        ...productsRes.rows[0],
        total_categories: categoriesRes.rows[0]?.total_categories ?? 0,
      },
    });
  } catch (err) {
    next(err);
  }
});

// --- Products (Includes internal product_prices ONLY on protected admin route) ---
adminRouter.get("/products", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        p.id, p.name, p.sku, p.brand, p.model, p.category, p.subcategory,
        p.condition, p.description, p.images,
        p.processor, p.processor_generation AS "processorGeneration",
        p.ram, p.storage_type AS "storageType", p.storage_capacity AS "storageCapacity",
        p.display_size AS "displaySize", p.graphics,
        p.operating_system AS "operatingSystem", p.battery_health AS "batteryHealth",
        p.keyboard_layout AS "keyboardLayout", p.charger_availability AS "chargerAvailability",
        p.ports, p.stock_quantity AS "stockQuantity", p.availability,
        p.storage_location AS "storageLocation", p.serial_number AS "serialNumber",
        p.warranty_type AS "warrantyType", p.warranty_duration AS "warrantyDuration",
        p.warranty_provider AS "warrantyProvider", p.warranty_description AS "warrantyDescription",
        p.publish_status AS "publishStatus", p.featured, p.best_value AS "bestValue",
        p.active, p.whatsapp_clicks AS "whatsappClicks",
        p.created_at AS "createdAt", p.updated_at AS "updatedAt",
        COALESCE(pp.purchase_price, 0)::float8 AS "purchasePrice",
        COALESCE(pp.selling_price, 0)::float8 AS "sellingPrice",
        COALESCE(pp.offer_price, 0)::float8 AS "offerPrice"
      FROM products p
      LEFT JOIN product_prices pp ON pp.product_id = p.id
      ORDER BY p.updated_at DESC
    `);
    res.json({ products: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/products", async (req, res, next) => {
  const client = await pool.connect();
  try {
    const b = req.body ?? {};
    const slugBase = String(b.name || "product")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const id = b.id || `${slugBase}-${Date.now().toString(36)}`;
    const stockQuantity = Math.max(0, Number(b.stockQuantity) || 0);
    const availability =
      stockQuantity === 0 ? "Out of Stock" : b.availability || "In Stock";

    await client.query("BEGIN");
    await client.query(
      `INSERT INTO products (
        id, name, sku, brand, model, category, subcategory, condition, description, images,
        processor, processor_generation, ram, storage_type, storage_capacity, display_size,
        graphics, operating_system, battery_health, keyboard_layout, charger_availability, ports,
        stock_quantity, availability, storage_location, serial_number,
        warranty_type, warranty_duration, warranty_provider, warranty_description,
        publish_status, featured, best_value, active
      ) VALUES (
        $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,
        $11,$12,$13,$14,$15,$16,
        $17,$18,$19,$20,$21,$22,
        $23,$24,$25,$26,
        $27,$28,$29,$30,
        $31,$32,$33,$34
      )`,
      [
        id,
        b.name,
        b.sku,
        b.brand,
        b.model || "Standard",
        b.category,
        b.subcategory || "General",
        b.condition || "Refurbished",
        b.description || "",
        Array.isArray(b.images) ? b.images : [],
        b.processor || "N/A",
        b.processorGeneration || "N/A",
        b.ram || "N/A",
        b.storageType || "N/A",
        b.storageCapacity || "N/A",
        b.displaySize || "N/A",
        b.graphics || "N/A",
        b.operatingSystem || "N/A",
        b.batteryHealth || "N/A",
        b.keyboardLayout || "N/A",
        b.chargerAvailability || "N/A",
        b.ports || "",
        stockQuantity,
        availability,
        b.storageLocation || "Main Store",
        b.serialNumber || "",
        b.warrantyType || "Store Hardware Warranty",
        b.warrantyDuration || "6 Months",
        b.warrantyProvider || "NAMMA TECH MART",
        b.warrantyDescription || "",
        b.publishStatus || "Published",
        Boolean(b.featured),
        Boolean(b.bestValue),
        b.active !== false,
      ]
    );

    await client.query(
      `INSERT INTO product_prices (product_id, purchase_price, selling_price, offer_price)
       VALUES ($1, $2, $3, $4)`,
      [
        id,
        Math.max(0, Number(b.purchasePrice) || 0),
        Math.max(0, Number(b.sellingPrice) || 0),
        Math.max(0, Number(b.offerPrice) || Number(b.sellingPrice) || 0),
      ]
    );

    await client.query("COMMIT");
    res.status(201).json({ id, created: true });
  } catch (err) {
    await client.query("ROLLBACK");
    next(err);
  } finally {
    client.release();
  }
});

adminRouter.put("/products/:id", async (req, res, next) => {
  const client = await pool.connect();
  try {
    const { id } = req.params;
    const b = req.body ?? {};
    const stockQuantity =
      b.stockQuantity !== undefined ? Math.max(0, Number(b.stockQuantity) || 0) : undefined;

    await client.query("BEGIN");
    const updated = await client.query(
      `UPDATE products SET
        name = COALESCE($2, name),
        sku = COALESCE($3, sku),
        brand = COALESCE($4, brand),
        model = COALESCE($5, model),
        category = COALESCE($6, category),
        subcategory = COALESCE($7, subcategory),
        condition = COALESCE($8, condition),
        description = COALESCE($9, description),
        images = COALESCE($10, images),
        processor = COALESCE($11, processor),
        processor_generation = COALESCE($12, processor_generation),
        ram = COALESCE($13, ram),
        storage_type = COALESCE($14, storage_type),
        storage_capacity = COALESCE($15, storage_capacity),
        display_size = COALESCE($16, display_size),
        graphics = COALESCE($17, graphics),
        operating_system = COALESCE($18, operating_system),
        battery_health = COALESCE($19, battery_health),
        keyboard_layout = COALESCE($20, keyboard_layout),
        charger_availability = COALESCE($21, charger_availability),
        stock_quantity = COALESCE($22, stock_quantity),
        availability = COALESCE($23, availability),
        storage_location = COALESCE($24, storage_location),
        serial_number = COALESCE($25, serial_number),
        warranty_type = COALESCE($26, warranty_type),
        warranty_duration = COALESCE($27, warranty_duration),
        warranty_provider = COALESCE($28, warranty_provider),
        warranty_description = COALESCE($29, warranty_description),
        publish_status = COALESCE($30, publish_status),
        featured = COALESCE($31, featured),
        best_value = COALESCE($32, best_value),
        ports = COALESCE($33, ports),
        active = COALESCE($34, active),
        updated_at = NOW()
      WHERE id = $1
      RETURNING id`,
      [
        id,
        b.name ?? null,
        b.sku ?? null,
        b.brand ?? null,
        b.model ?? null,
        b.category ?? null,
        b.subcategory ?? null,
        b.condition ?? null,
        b.description ?? null,
        Array.isArray(b.images) ? b.images : null,
        b.processor ?? null,
        b.processorGeneration ?? null,
        b.ram ?? null,
        b.storageType ?? null,
        b.storageCapacity ?? null,
        b.displaySize ?? null,
        b.graphics ?? null,
        b.operatingSystem ?? null,
        b.batteryHealth ?? null,
        b.keyboardLayout ?? null,
        b.chargerAvailability ?? null,
        stockQuantity ?? null,
        b.availability ?? null,
        b.storageLocation ?? null,
        b.serialNumber ?? null,
        b.warrantyType ?? null,
        b.warrantyDuration ?? null,
        b.warrantyProvider ?? null,
        b.warrantyDescription ?? null,
        b.publishStatus ?? null,
        typeof b.featured === "boolean" ? b.featured : null,
        typeof b.bestValue === "boolean" ? b.bestValue : null,
        b.ports ?? null,
        typeof b.active === "boolean" ? b.active : null,
      ]
    );

    if (updated.rows.length === 0) {
      await client.query("ROLLBACK");
      res.status(404).json({ error: "Product not found." });
      return;
    }

    if (
      b.purchasePrice !== undefined ||
      b.sellingPrice !== undefined ||
      b.offerPrice !== undefined
    ) {
      await client.query(
        `INSERT INTO product_prices (product_id, purchase_price, selling_price, offer_price)
         VALUES ($1, $2, $3, $4)
         ON CONFLICT (product_id) DO UPDATE SET
           purchase_price = COALESCE($2, product_prices.purchase_price),
           selling_price = COALESCE($3, product_prices.selling_price),
           offer_price = COALESCE($4, product_prices.offer_price),
           updated_at = NOW()`,
        [
          id,
          b.purchasePrice !== undefined ? Math.max(0, Number(b.purchasePrice)) : null,
          b.sellingPrice !== undefined ? Math.max(0, Number(b.sellingPrice)) : null,
          b.offerPrice !== undefined ? Math.max(0, Number(b.offerPrice)) : null,
        ]
      );
    }

    await client.query("COMMIT");
    res.json({ updated: true, id });
  } catch (err) {
    await client.query("ROLLBACK");
    next(err);
  } finally {
    client.release();
  }
});

adminRouter.delete("/products/:id", async (req, res, next) => {
  try {
    const result = await pool.query(`DELETE FROM products WHERE id = $1`, [
      req.params.id,
    ]);
    if (result.rowCount === 0) {
      res.status(404).json({ error: "Product not found." });
      return;
    }
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// --- Internal Pricing ---
adminRouter.get("/prices", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT
        p.id, p.name, p.sku,
        COALESCE(pp.purchase_price, 0)::float8 AS "purchasePrice",
        COALESCE(pp.selling_price, 0)::float8 AS "sellingPrice",
        COALESCE(pp.offer_price, 0)::float8 AS "offerPrice",
        (COALESCE(NULLIF(pp.offer_price, 0), pp.selling_price, 0) - COALESCE(pp.purchase_price, 0))::float8 AS "internalMargin"
      FROM products p
      LEFT JOIN product_prices pp ON pp.product_id = p.id
      ORDER BY p.name ASC
    `);
    res.json({ prices: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/prices/:productId", async (req, res, next) => {
  try {
    const { productId } = req.params;
    const { purchasePrice = 0, sellingPrice = 0, offerPrice = 0 } = req.body ?? {};
    await pool.query(
      `INSERT INTO product_prices (product_id, purchase_price, selling_price, offer_price, updated_at)
       VALUES ($1, $2, $3, $4, NOW())
       ON CONFLICT (product_id) DO UPDATE SET
         purchase_price = $2,
         selling_price = $3,
         offer_price = $4,
         updated_at = NOW()`,
      [
        productId,
        Math.max(0, Number(purchasePrice)),
        Math.max(0, Number(sellingPrice)),
        Math.max(0, Number(offerPrice)),
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

// --- Inventory & Transactional Stock Adjustment ---
adminRouter.get("/inventory", async (_req, res, next) => {
  try {
    const [itemsRes, movementsRes] = await Promise.all([
      pool.query(`
        SELECT id, name, sku, serial_number AS "serialNumber",
               storage_location AS "storageLocation",
               stock_quantity AS "stockQuantity", availability
        FROM products
        ORDER BY stock_quantity ASC, name ASC
      `),
      pool.query(`
        SELECT id, product_id AS "productId", product_name AS "productName",
               sku, type, quantity_delta AS "quantityDelta",
               previous_stock AS "previousStock", new_stock AS "newStock",
               reason, performed_by AS "performedBy",
               created_at AS "timestamp"
        FROM stock_movements
        ORDER BY created_at DESC
        LIMIT 50
      `),
    ]);
    res.json({ items: itemsRes.rows, movements: movementsRes.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post(
  "/inventory/adjust",
  async (req: AuthenticatedRequest, res, next) => {
    const client = await pool.connect();
    try {
      const { productId, type, quantity, reason = "" } = (req.body ?? {}) as {
        productId?: string;
        type?: "Add" | "Reduce" | "Adjustment";
        quantity?: number;
        reason?: string;
      };

      const qty = Number(quantity);
      if (!productId || !type || !Number.isFinite(qty) || qty < 0) {
        res.status(400).json({ error: "Valid productId, type, and non-negative quantity required." });
        return;
      }

      await client.query("BEGIN");
      const prodRes = await client.query(
        `SELECT id, name, sku, stock_quantity FROM products WHERE id = $1 FOR UPDATE`,
        [productId]
      );
      if (prodRes.rows.length === 0) {
        await client.query("ROLLBACK");
        res.status(404).json({ error: "Product not found." });
        return;
      }

      const prod = prodRes.rows[0];
      const prevStock = Number(prod.stock_quantity);
      let newStock = prevStock;

      if (type === "Add") newStock = prevStock + qty;
      else if (type === "Reduce") newStock = prevStock - qty;
      else newStock = qty;

      if (newStock < 0) {
        await client.query("ROLLBACK");
        res.status(400).json({
          error: `Stock cannot be negative. Current stock is ${prevStock}.`,
        });
        return;
      }

      const nextAvailability =
        newStock === 0
          ? "Out of Stock"
          : newStock <= 3
          ? "Limited Stock"
          : "In Stock";

      await client.query(
        `UPDATE products
         SET stock_quantity = $2, availability = $3, updated_at = NOW()
         WHERE id = $1`,
        [productId, newStock, nextAvailability]
      );

      const movId = `mov-${Date.now().toString(36)}`;
      await client.query(
        `INSERT INTO stock_movements (id, product_id, product_name, sku, type, quantity_delta, previous_stock, new_stock, reason, performed_by)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
        [
          movId,
          prod.id,
          prod.name,
          prod.sku,
          type,
          newStock - prevStock,
          prevStock,
          newStock,
          reason || `${type} stock update`,
          req.admin?.name || "Admin",
        ]
      );

      await client.query("COMMIT");
      res.json({
        updated: true,
        previousStock: prevStock,
        newStock,
        availability: nextAvailability,
      });
    } catch (err) {
      await client.query("ROLLBACK");
      next(err);
    } finally {
      client.release();
    }
  }
);

// --- Categories ---
adminRouter.get("/categories", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT id, name, slug, short_description AS "shortDescription",
             subcategories, image, display_order AS "displayOrder", enabled
      FROM categories
      ORDER BY display_order ASC
    `);
    res.json({ categories: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/categories", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    const id = `cat-${Date.now().toString(36)}`;
    const slug = String(b.name || id)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    const maxRes = await pool.query(
      `SELECT COALESCE(MAX(display_order), 0)::int AS max_order FROM categories`
    );
    const nextOrder = (maxRes.rows[0]?.max_order ?? 0) + 1;

    await pool.query(
      `INSERT INTO categories (id, name, slug, short_description, subcategories, image, display_order, enabled)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)`,
      [
        id,
        b.name,
        slug,
        b.shortDescription || "",
        Array.isArray(b.subcategories) ? b.subcategories : [],
        b.image || "/images/prod-dell-latitude.jpg",
        nextOrder,
        b.enabled !== false,
      ]
    );
    res.status(201).json({ id, created: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/categories/:id", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `UPDATE categories SET
        name = COALESCE($2, name),
        subcategories = COALESCE($3, subcategories),
        image = COALESCE($4, image),
        display_order = COALESCE($5, display_order),
        enabled = COALESCE($6, enabled),
        updated_at = NOW()
      WHERE id = $1`,
      [
        req.params.id,
        b.name ?? null,
        Array.isArray(b.subcategories) ? b.subcategories : null,
        b.image ?? null,
        typeof b.displayOrder === "number" ? b.displayOrder : null,
        typeof b.enabled === "boolean" ? b.enabled : null,
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete("/categories/:id", async (req, res, next) => {
  try {
    await pool.query(`DELETE FROM categories WHERE id = $1`, [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// --- Offers ---
adminRouter.get("/offers", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT id, type, badge_text AS "badgeText", title,
             highlight_text AS "highlightText", subtitle,
             validity_label AS "validityLabel",
             cta_label AS "ctaLabel", cta_href AS "ctaHref",
             whatsapp_message AS "whatsappMessage",
             image, color_theme AS "colorTheme",
             display_order AS "displayOrder", active
      FROM offers
      ORDER BY display_order ASC
    `);
    res.json({ offers: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/offers", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    const id = `off-${Date.now().toString(36)}`;
    const maxRes = await pool.query(
      `SELECT COALESCE(MAX(display_order), 0)::int AS max_order FROM offers`
    );
    const nextOrder = (maxRes.rows[0]?.max_order ?? 0) + 1;

    await pool.query(
      `INSERT INTO offers (id, type, badge_text, title, highlight_text, subtitle, validity_label, cta_label, cta_href, whatsapp_message, image, color_theme, display_order, active)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14)`,
      [
        id,
        b.type || "Hero Offer Banner",
        b.badgeText || "OFFER",
        b.title,
        b.highlightText || "",
        b.subtitle || "",
        b.validityLabel || "Limited Time Offer",
        b.ctaLabel || "Explore Now",
        b.ctaHref || "/offers",
        b.whatsappMessage || "",
        b.image || "/images/hero-tech.jpg",
        b.colorTheme || "orange",
        nextOrder,
        b.active !== false,
      ]
    );
    res.status(201).json({ id, created: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/offers/:id", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `UPDATE offers SET
        type = COALESCE($2, type),
        badge_text = COALESCE($3, badge_text),
        title = COALESCE($4, title),
        highlight_text = COALESCE($5, highlight_text),
        subtitle = COALESCE($6, subtitle),
        validity_label = COALESCE($7, validity_label),
        cta_label = COALESCE($8, cta_label),
        cta_href = COALESCE($9, cta_href),
        whatsapp_message = COALESCE($10, whatsapp_message),
        image = COALESCE($11, image),
        color_theme = COALESCE($12, color_theme),
        display_order = COALESCE($13, display_order),
        active = COALESCE($14, active)
      WHERE id = $1`,
      [
        req.params.id,
        b.type ?? null,
        b.badgeText ?? null,
        b.title ?? null,
        b.highlightText ?? null,
        b.subtitle ?? null,
        b.validityLabel ?? null,
        b.ctaLabel ?? null,
        b.ctaHref ?? null,
        b.whatsappMessage ?? null,
        b.image ?? null,
        b.colorTheme ?? null,
        typeof b.displayOrder === "number" ? b.displayOrder : null,
        typeof b.active === "boolean" ? b.active : null,
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete("/offers/:id", async (req, res, next) => {
  try {
    await pool.query(`DELETE FROM offers WHERE id = $1`, [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// --- Banners ---
adminRouter.get("/banners", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT id, title, description, cta_label AS "ctaLabel",
             cta_href AS "ctaHref", desktop_image AS "desktopImage",
             mobile_image AS "mobileImage", display_order AS "displayOrder", active
      FROM banners
      ORDER BY display_order ASC
    `);
    res.json({ banners: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/banners", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    const id = `ban-${Date.now().toString(36)}`;
    const maxRes = await pool.query(
      `SELECT COALESCE(MAX(display_order), 0)::int AS max_order FROM banners`
    );
    const nextOrder = (maxRes.rows[0]?.max_order ?? 0) + 1;

    await pool.query(
      `INSERT INTO banners (id, title, description, cta_label, cta_href, desktop_image, mobile_image, display_order, active)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
      [
        id,
        b.title,
        b.description || "",
        b.ctaLabel || "Explore Offers",
        b.ctaHref || "/offers",
        b.desktopImage || "/images/hero-tech.jpg",
        b.mobileImage || "/images/prod-asus-laptop.jpg",
        nextOrder,
        b.active !== false,
      ]
    );
    res.status(201).json({ id, created: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/banners/:id", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `UPDATE banners SET
        title = COALESCE($2, title),
        description = COALESCE($3, description),
        cta_label = COALESCE($4, cta_label),
        cta_href = COALESCE($5, cta_href),
        desktop_image = COALESCE($6, desktop_image),
        mobile_image = COALESCE($7, mobile_image),
        display_order = COALESCE($8, display_order),
        active = COALESCE($9, active)
      WHERE id = $1`,
      [
        req.params.id,
        b.title ?? null,
        b.description ?? null,
        b.ctaLabel ?? null,
        b.ctaHref ?? null,
        b.desktopImage ?? null,
        b.mobileImage ?? null,
        typeof b.displayOrder === "number" ? b.displayOrder : null,
        typeof b.active === "boolean" ? b.active : null,
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.delete("/banners/:id", async (req, res, next) => {
  try {
    await pool.query(`DELETE FROM banners WHERE id = $1`, [req.params.id]);
    res.json({ deleted: true });
  } catch (err) {
    next(err);
  }
});

// --- WhatsApp Settings ---
adminRouter.get("/whatsapp-settings", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT country_code AS "countryCode",
             business_number AS "businessNumber",
             default_message AS "defaultMessage",
             product_template AS "productTemplate",
             button_text AS "buttonText"
      FROM whatsapp_settings
      WHERE id = 1
    `);
    res.json({ settings: result.rows[0] ?? null });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/whatsapp-settings", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `INSERT INTO whatsapp_settings (id, country_code, business_number, default_message, product_template, button_text, updated_at)
       VALUES (1, $1, $2, $3, $4, $5, NOW())
       ON CONFLICT (id) DO UPDATE SET
         country_code = $1,
         business_number = $2,
         default_message = $3,
         product_template = $4,
         button_text = $5,
         updated_at = NOW()`,
      [
        String(b.countryCode || "91").replace(/\D/g, ""),
        String(b.businessNumber || ""),
        String(b.defaultMessage || ""),
        String(b.productTemplate || ""),
        String(b.buttonText || "Enquire on WhatsApp"),
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

// --- Contact Us & Store Settings ---
adminRouter.get("/contact-settings", async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT page_title AS "pageTitle",
             page_subtitle AS "pageSubtitle",
             support_title AS "supportTitle",
             support_description AS "supportDescription",
             email,
             phone_display AS "phoneDisplay",
             address,
             working_hours AS "workingHours",
             google_maps_url AS "googleMapsUrl",
             instagram_url AS "instagramUrl",
             facebook_url AS "facebookUrl",
             youtube_url AS "youtubeUrl",
             linkedin_url AS "linkedinUrl",
             announcement_text AS "announcementText"
      FROM contact_settings
      WHERE id = 1
    `);
    res.json({ settings: result.rows[0] ?? null });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/contact-settings", async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `INSERT INTO contact_settings (
         id, page_title, page_subtitle, support_title, support_description,
         email, phone_display, address, working_hours, google_maps_url,
         instagram_url, facebook_url, youtube_url, linkedin_url, announcement_text, updated_at
       ) VALUES (1, $1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14, NOW())
       ON CONFLICT (id) DO UPDATE SET
         page_title = $1,
         page_subtitle = $2,
         support_title = $3,
         support_description = $4,
         email = $5,
         phone_display = $6,
         address = $7,
         working_hours = $8,
         google_maps_url = $9,
         instagram_url = $10,
         facebook_url = $11,
         youtube_url = $12,
         linkedin_url = $13,
         announcement_text = $14,
         updated_at = NOW()`,
      [
        String(b.pageTitle || "Contact NAMMA TECH MART"),
        String(b.pageSubtitle || ""),
        String(b.supportTitle || "Direct WhatsApp Support"),
        String(b.supportDescription || ""),
        String(b.email || "sales@nammatechmart.com"),
        String(b.phoneDisplay || "+91 98XXX XXXXX"),
        String(b.address || ""),
        String(b.workingHours || ""),
        String(b.googleMapsUrl || ""),
        String(b.instagramUrl || "https://instagram.com"),
        String(b.facebookUrl || "https://facebook.com"),
        String(b.youtubeUrl || "https://youtube.com"),
        String(b.linkedinUrl || "https://linkedin.com"),
        String(b.announcementText || ""),
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

// --- Analytics (WhatsApp CTA Button Clicks Only) ---
adminRouter.get("/analytics", async (_req, res, next) => {
  try {
    const [topProducts, categoryClicks, totalRes, dailyRes, monthlyRes] =
      await Promise.all([
        pool.query(`
          SELECT id, name, category, condition, whatsapp_clicks AS "whatsappClicks"
          FROM products
          ORDER BY whatsapp_clicks DESC
          LIMIT 10
        `),
        pool.query(`
          SELECT category, COALESCE(SUM(whatsapp_clicks), 0)::int AS clicks
          FROM products
          GROUP BY category
          ORDER BY clicks DESC
        `),
        pool.query(`
          SELECT COALESCE(SUM(whatsapp_clicks), 0)::int AS "totalClicks"
          FROM products
        `),
        pool.query(`
          SELECT TO_CHAR(clicked_at::date, 'Mon DD') AS label,
                 COUNT(*)::int AS clicks
          FROM whatsapp_click_events
          WHERE clicked_at >= NOW() - INTERVAL '14 days'
          GROUP BY clicked_at::date
          ORDER BY clicked_at::date ASC
        `),
        pool.query(`
          SELECT TO_CHAR(DATE_TRUNC('month', clicked_at), 'Mon YYYY') AS label,
                 COUNT(*)::int AS clicks
          FROM whatsapp_click_events
          WHERE clicked_at >= NOW() - INTERVAL '6 months'
          GROUP BY DATE_TRUNC('month', clicked_at)
          ORDER BY DATE_TRUNC('month', clicked_at) ASC
        `),
      ]);

    res.json({
      note: "Tracks WhatsApp CTA button clicks only, not confirmed messages or sales.",
      totalClicks: totalRes.rows[0]?.totalClicks ?? 0,
      topProducts: topProducts.rows,
      categoryClicks: categoryClicks.rows,
      dailyClicks: dailyRes.rows,
      monthlyClicks: monthlyRes.rows,
    });
  } catch (err) {
    next(err);
  }
});

// --- Admin Users (Super Admin Protected) ---
adminRouter.get("/users", requireSuperAdmin, async (_req, res, next) => {
  try {
    const result = await pool.query(`
      SELECT id, name, email, role, active, last_login AS "lastLogin", created_at AS "createdAt"
      FROM admin_users
      ORDER BY created_at DESC
    `);
    res.json({ users: result.rows });
  } catch (err) {
    next(err);
  }
});

adminRouter.post("/users", requireSuperAdmin, async (req, res, next) => {
  try {
    const b = req.body ?? {};
    const id = `usr-${Date.now().toString(36)}`;
    const hash = await bcrypt.hash(String(b.password || "Demo@2026"), 10);
    await pool.query(
      `INSERT INTO admin_users (id, name, email, password_hash, role, active)
       VALUES ($1, $2, $3, $4, $5, $6)`,
      [id, b.name, b.email, hash, b.role || "Catalog Manager", b.active !== false]
    );
    res.status(201).json({ id, created: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.put("/users/:id", requireSuperAdmin, async (req, res, next) => {
  try {
    const b = req.body ?? {};
    await pool.query(
      `UPDATE admin_users SET
        name = COALESCE($2, name),
        email = COALESCE($3, email),
        role = COALESCE($4, role),
        active = COALESCE($5, active)
      WHERE id = $1`,
      [
        req.params.id,
        b.name ?? null,
        b.email ?? null,
        b.role ?? null,
        typeof b.active === "boolean" ? b.active : null,
      ]
    );
    res.json({ updated: true });
  } catch (err) {
    next(err);
  }
});

adminRouter.post(
  "/users/:id/reset-password",
  requireSuperAdmin,
  async (req, res, next) => {
    try {
      const { newPassword = "TempPassword@2026" } = (req.body ?? {}) as {
        newPassword?: string;
      };
      const hash = await bcrypt.hash(newPassword, 10);
      await pool.query(
        `UPDATE admin_users SET password_hash = $2 WHERE id = $1`,
        [req.params.id, hash]
      );
      res.json({ reset: true });
    } catch (err) {
      next(err);
    }
  }
);
