import { readFileSync } from "node:fs";
import pg from "pg";
import { config } from "../config.js";

if (!config.DATABASE_URL) throw new Error("DATABASE_URL .env da yo'q");

const pool = new pg.Pool({ connectionString: config.DATABASE_URL });

const sql = readFileSync(new URL("../db/schema.sql", import.meta.url), "utf8");
await pool.query(sql);
console.log("Schema tayyor");

await pool.end();