import pg from "pg";
import { requireConfig } from "../config.js";
import { lazy } from "../lib/lazy.js";

export const pool = lazy(() => new pg.Pool({ connectionString: requireConfig("DATABASE_URL") }));
