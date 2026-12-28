import { Router } from "express";
import { pool } from "../db/pool.js";

export const publicRouter = Router();

// Public Products List — NEVER queries product_prices and only returns Published + Active products
publicRouter.get("/products", async (req, res, next) => {
  try {
    const {
      search = "",
      category = "All",
      brand = "All",
      condition = "All",
      availability = "All",
      sort = "latest",
    } = req.query as Record<string, string>;

    const conditions: string[] = [
      "publish_status = 'Published'",
      "active = TRUE",
    ];
    const params: unknown[] = [];

    if (search.trim()) {
      params.push(`%${search.trim()}%`);
      const idx = params.length;
      conditions.push(
        `(name ILIKE $${idx} OR brand ILIKE $${idx} OR model ILIKE $${idx} OR sku ILIKE $${idx} OR processor ILIKE $${idx} OR ram ILIKE $${idx})`
      );
    }

    if (category && category !== "All") {
      if (category === "Laptops") {
        conditions.push(
          "category IN ('New Laptops', 'Refurbished Laptops', 'Second-hand Laptops')"
        );
      } else {
        params.push(category);
        conditions.push(`category = $${params.length}`);
      }
    }

    if (brand && brand !== "All") {
      params.push(brand);
      conditions.push(`brand = $${params.length}`);
    }

    if (condition && condition !== "All") {
      params.push(condition);
      conditions.push(`condition = $${params.length}`);
    }

    if (availability && availability !== "All") {
      params.push(availability);
      conditions.push(`availability = $${params.length}`);
    }

    let orderClause = "ORDER BY created_at DESC";
    if (sort === "name-asc") orderClause = "ORDER BY name ASC";
    if (sort === "name-desc") orderClause = "ORDER BY name DESC";

    const sql = `
      SELECT
        id, name, brand, model, category, subcategory, condition,
        processor, ram, storage_capacity AS storage, graphics,
        display_size AS display, operating_system AS "operatingSystem",
        ports, description, images,
        warranty_description AS warranty,
        availability, sku, featured, best_value AS "bestValue",
        created_at AS "createdAt"
      FROM products
      WHERE ${conditions.join(" AND ")}
      ${orderClause}
    `;

    const result = await pool.query(sql, params);
    res.json({ products: result.rows });
  } catch (err) {
    next(err);
  }
});

// Public Product Details — zero pricing fields
publicRouter.get("/products/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      `SELECT
        id, name, brand, model, category, subcategory, condition,
        processor, ram, storage_capacity AS storage, graphics,
        display_size AS display, operating_system AS "operatingSystem",
        ports, description, images,
        warranty_description AS warranty,
        availability, sku, featured, best_value AS "bestValue",
        created_at AS "createdAt"
      FROM products
      WHERE id = $1 AND publish_status = 'Published' AND active = TRUE
      LIMIT 1`,
      [id]
    );

    if (result.rows.length === 0) {
      res.status(404).json({ error: "Product not found." });
      return;
    }

    const product = result.rows[0];
    const relatedRes = await pool.query(
      `SELECT
        id, name, brand, model, category, condition,
        processor, ram, storage_capacity AS storage, graphics,
        images, warranty_description AS warranty, availability, sku,
        featured, created_at AS "createdAt"
      FROM products
      WHERE id <> $1 AND publish_status = 'Published' AND active = TRUE
        AND (category = $2 OR brand = $3)
      ORDER BY created_at DESC
      LIMIT 4`,
      [id, product.category, product.brand]
    );

    res.json({ product, related: relatedRes.rows });
  } catch (err) {
    next(err);
  }
});

publicRouter.get("/categories", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, name, slug, short_description AS "shortDescription",
              subcategories, image, display_order AS "displayOrder"
       FROM categories
       WHERE enabled = TRUE
       ORDER BY display_order ASC`
    );
    res.json({ categories: result.rows });
  } catch (err) {
    next(err);
  }
});

publicRouter.get("/offers", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, type, badge_text AS "badgeText", title,
              highlight_text AS "highlightText", subtitle,
              validity_label AS "validityLabel",
              cta_label AS "ctaLabel", cta_href AS "ctaHref",
              whatsapp_message AS "whatsappMessage",
              image, color_theme AS "colorTheme",
              display_order AS "displayOrder"
       FROM offers
       WHERE active = TRUE
       ORDER BY display_order ASC`
    );
    res.json({ offers: result.rows });
  } catch (err) {
    next(err);
  }
});

publicRouter.get("/banners", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT id, title, description, cta_label AS "ctaLabel",
              cta_href AS "ctaHref", desktop_image AS "desktopImage",
              mobile_image AS "mobileImage", display_order AS "displayOrder"
       FROM banners
       WHERE active = TRUE
       ORDER BY display_order ASC`
    );
    res.json({ banners: result.rows });
  } catch (err) {
    next(err);
  }
});

publicRouter.get("/whatsapp-config", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT country_code AS "countryCode",
              business_number AS "businessNumber",
              default_message AS "defaultMessage",
              product_template AS "productTemplate",
              button_text AS "buttonText"
       FROM whatsapp_settings
       WHERE id = 1`
    );
    res.json({ settings: result.rows[0] ?? null });
  } catch (err) {
    next(err);
  }
});

publicRouter.get("/contact-config", async (_req, res, next) => {
  try {
    const result = await pool.query(
      `SELECT page_title AS "pageTitle",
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
       WHERE id = 1`
    );
    res.json({ settings: result.rows[0] ?? null });
  } catch (err) {
    next(err);
  }
});

publicRouter.post("/analytics/whatsapp-click", async (req, res, next) => {
  try {
    const { productId = null, category = "General", source = "product_card" } =
      (req.body ?? {}) as {
        productId?: string | null;
        category?: string;
        source?: string;
      };

    const client = await pool.connect();
    try {
      await client.query("BEGIN");
      await client.query(
        `INSERT INTO whatsapp_click_events (product_id, category, source)
         VALUES ($1, $2, $3)`,
        [productId, category, source]
      );
      if (productId) {
        await client.query(
          `UPDATE products SET whatsapp_clicks = whatsapp_clicks + 1 WHERE id = $1`,
          [productId]
        );
      }
      await client.query("COMMIT");
    } catch (txErr) {
      await client.query("ROLLBACK");
      throw txErr;
    } finally {
      client.release();
    }

    res.status(201).json({ recorded: true });
  } catch (err) {
    next(err);
  }
});
