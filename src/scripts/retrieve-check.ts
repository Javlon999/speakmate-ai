import { retrieveChunks } from "../rag/retrieve.js";
import { pool } from "../db/pool.js";

const query = process.argv.slice(2).join(" ") || "What did you do last weekend? I don't know how to say";

for (let i = 1; i <= 5; i++) {
  const t = Date.now();
  const chunks = await retrieveChunks(query);
  console.log(`#${i} jami ${Date.now() - t}ms`);
  if (i === 1) {
    console.log("so'rov:", query);
    for (const c of chunks) console.log(`${c.sim.toFixed(2)}  ${c.slug}  ${c.title}`);
  }
}
await pool.end();
