import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export async function initializeSchema(): Promise<void> {
  const schemaPath = path.join(__dirname, "schema.sql");
  const sql = fs.readFileSync(schemaPath, "utf8");
  await pool.query(sql);
}

if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  initializeSchema()
    .then(() => {
      console.log("PostgreSQL schema initialized successfully.");
      return pool.end();
    })
    .catch((err) => {
      console.error("Failed to initialize PostgreSQL schema:", err);
      process.exit(1);
    });
}
