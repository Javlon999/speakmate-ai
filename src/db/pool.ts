import pg from "pg";
import { config } from "../config.js";

if (!config.DATABASE_URL) throw new Error("DATABASE_URL .env da yo'q");

export const pool = new pg.Pool({ connectionString: config.DATABASE_URL });