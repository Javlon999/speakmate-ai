import pg from "pg";
import { config } from "../config.js";

if(!config.DATABASE_URL) {
    throw new Error("DATABASE_URL does not exists in .env")
}

const pool=new pg.Pool({connectionString:config.DATABASE_URL})

const res = await pool.query("select 1 as one, now() as server_time");
console.log(res.rows)

await pool.end()