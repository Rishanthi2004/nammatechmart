import { Router } from "express";
import bcrypt from "bcryptjs";
import { pool } from "../db/pool.js";
import {
  requireAdminAuth,
  signAdminToken,
  type AuthenticatedRequest,
} from "../middleware/auth.js";

export const adminAuthRouter = Router();

adminAuthRouter.post("/login", async (req, res, next) => {
  try {
    const { email, password } = (req.body ?? {}) as {
      email?: string;
      password?: string;
    };

    if (!email || !password) {
      res.status(400).json({ error: "Email and password are required." });
      return;
    }

    const result = await pool.query(
      `SELECT id, name, email, password_hash, role, active
       FROM admin_users
       WHERE LOWER(email) = LOWER($1)
       LIMIT 1`,
      [email.trim()]
    );

    if (result.rows.length === 0) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    const user = result.rows[0];
    if (!user.active) {
      res.status(403).json({ error: "This admin account is disabled." });
      return;
    }

    const matches = await bcrypt.compare(password, user.password_hash);
    if (!matches) {
      res.status(401).json({ error: "Invalid email or password." });
      return;
    }

    await pool.query(
      `UPDATE admin_users SET last_login = NOW() WHERE id = $1`,
      [user.id]
    );

    const token = signAdminToken({
      userId: user.id,
      email: user.email,
      name: user.name,
      role: user.role,
    });

    res.json({
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (err) {
    next(err);
  }
});

adminAuthRouter.get(
  "/me",
  requireAdminAuth,
  (req: AuthenticatedRequest, res) => {
    res.json({ user: req.admin });
  }
);
