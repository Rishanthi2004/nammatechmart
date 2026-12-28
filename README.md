# NAMMA TECH MART — Full-Stack Workspace

The project is cleanly separated into **Frontend** (`namma-tech-mart/`) and **Backend** (`backend/`) with **PostgreSQL** as the database.

## Folder Structure

- `namma-tech-mart/` — Next.js App Router frontend (Customer Storefront + Admin Panel UI)
- `backend/` — Node.js + Express + TypeScript REST API + PostgreSQL (`pg`)

## PostgreSQL Setup

1. Create the PostgreSQL database (using pgAdmin or `psql`):
   ```sql
   CREATE DATABASE namma_tech_mart;
   ```
2. Update `backend/.env` with your PostgreSQL credentials (`DATABASE_URL`, `PGUSER`, `PGPASSWORD`).
3. Initialize tables and seed initial data:
   ```powershell
   npm run db:init
   npm run db:seed
   ```

## Running Frontend & Backend

- **Start Backend API (`http://localhost:5000`):**
  ```powershell
  npm run dev:backend
  ```
- **Start Frontend (`http://localhost:3000`):**
  ```powershell
  npm run dev:frontend
  ```

## Security & Architecture Notes

- Internal product pricing lives exclusively in PostgreSQL table `product_prices` and is only returned by JWT-protected `/api/admin/*` endpoints.
- Public `/api/public/*` endpoints return only published, active products with zero pricing fields.
- Seeded admin login: `admin@nammatechmart.com` / `Demo@2026` (hashed in PostgreSQL via `bcryptjs`).

## Production Hosting Checklist (Senior Handover)

1. **Backend (`backend/`) Environment Variables (`backend/.env`):**
   - `PORT=5000`
   - `NODE_ENV=production`
   - `CORS_ORIGIN=https://your-frontend-domain.com`
   - `PUBLIC_BACKEND_URL=https://your-backend-domain.com`
   - `DATABASE_URL=postgresql://USER:PASSWORD@HOST:5432/namma_tech_mart`
   - `JWT_SECRET=<strong-random-secret>`
2. **Database Initialization:**
   - Run `npm --prefix backend run db:init` then `npm --prefix backend run db:seed`.
   - Change the seeded `Demo@2026` password via `/admin/users` after signing in.
3. **Frontend (`namma-tech-mart/`) Environment Variables:**
   - `NEXT_PUBLIC_API_URL=https://your-backend-domain.com/api`
   - `NEXT_PUBLIC_SITE_URL=https://your-frontend-domain.com`
   - `NEXT_PUBLIC_WHATSAPP_NUMBER=91XXXXXXXXXX`
4. **Update Store Contact Placeholders:**
   - Update real WhatsApp number in `/admin/whatsapp-settings` and fallback values in `namma-tech-mart/lib/config.ts`.
   - For ephemeral containers, attach persistent storage to `backend/uploads/` or configure external object storage.
