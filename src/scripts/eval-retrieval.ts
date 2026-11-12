// Retrieval eval: npm run eval:retrieval            (hamma kategoriyalar)
//                 npm run eval:retrieval -- --grammar (faqat grammar chunklar ichida)
// expected: bitta slug yoki qabul qilinadigan slug'lar ro'yxati.
import { readFileSync } from "node:fs";
import { pool } from "../db/pool.js";
import { openaiEmbed } from "../adapters/embed.js";
import { searchByVector } from "../rag/retrieve.js";

type Case = { id: string; query: string; expected: string | string[] };
const topicsArg = process.argv.find((a) => a.startsWith("--topics="));
const topics = topicsArg
  ? topicsArg.split("=")[1]!.split(",")
  : process.argv.includes("--grammar") ? ["grammar"] : undefined;

const cases: Case[] = readFileSync(new URL("../eval/retrieval.jsonl", import.meta.url), "utf8")
  .split("\n")
  .filter((l) => l.trim())
  .map((l) => JSON.parse(l));

const vectors = await openaiEmbed.embed(cases.map((c) => c.query));

let top1 = 0, top3 = 0;
for (const [i, c] of cases.entries()) {
  const rows = await searchByVector(vectors[i]!, 3, topics);
  const expected = Array.isArray(c.expected) ? c.expected : [c.expected];
  const rank = rows.findIndex((r) => expected.includes(r.slug));
  if (rank === 0) top1++;
  if (rank >= 0) top3++;

  const found = rank === 0 ? "OK  " : rank > 0 ? "TOP3" : "FAIL";
  const got = rows.map((r) => `${r.slug} (${r.sim.toFixed(2)})`).join(", ");
  console.log(`${found} ${c.id} "${c.query}" kutilgan=${expected.join("|")} | ${got}`);
}

console.log(`\nRejim: ${topics ? "faqat " + topics.join(",") : "hamma kategoriya"}`);
console.log(`Top-1: ${top1}/${cases.length}`);
console.log(`Top-3: ${top3}/${cases.length}`);
await pool.end();
