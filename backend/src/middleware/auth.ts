import type { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

export interface AdminJwtPayload {
  userId: string;
  email: string;
  name: string;
  role: string;
}

export interface AuthenticatedRequest extends Request {
  admin?: AdminJwtPayload;
}

function getJwtSecret(): string {
  return process.env.JWT_SECRET || "namma-tech-mart-dev-jwt-secret-change-in-prod";
}

export function signAdminToken(payload: AdminJwtPayload): string {
  const expiresIn = (process.env.JWT_EXPIRES_IN || "12h") as jwt.SignOptions["expiresIn"];
  return jwt.sign(payload, getJwtSecret(), { expiresIn });
}

export function requireAdminAuth(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ error: "Authorization token required." });
    return;
  }

  const token = authHeader.slice(7).trim();
  try {
    const decoded = jwt.verify(token, getJwtSecret()) as AdminJwtPayload;
    req.admin = decoded;
    next();
  } catch {
    res.status(401).json({ error: "Invalid or expired admin session token." });
  }
}

export function requireSuperAdmin(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  if (!req.admin || req.admin.role !== "Super Admin") {
    res.status(403).json({ error: "Super Admin permission required." });
    return;
  }
  next();
}
