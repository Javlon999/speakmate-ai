// src/scripts/chunk-count.ts (TEKSHIRILMAGAN)
import { pool } from "../db/pool.js";
const r = await pool.query("select topic, count(*) from knowledge_chunks group by topic order by topic");
console.log(r.rows);
await pool.end();