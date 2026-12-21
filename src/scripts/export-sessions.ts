import { appendFileSync, existsSync, readFileSync } from "node:fs";
import { pool } from "../db/pool.js";

const OUT = new URL("../eval/scoring-sessions.jsonl", import.meta.url);
const arg = (name: string) => process.argv.find((a) => a.startsWith(`--${name}=`))?.split("=")[1];
const since = arg("since") ?? "1970-01-01";
const minUser = Number(arg("min") ?? 3);
const includeActive = process.argv.includes("--all");
const write = process.argv.includes("--write");

const sres = await pool.query(
  `select id, status, started_at from sessions
   where started_at >= $1::timestamptz and ($2::boolean or status = 'finished')
   order by started_at`,
  [since, includeActive],
);
const mres = await pool.query(
  `select session_id, role, lang, content from messages
   where session_id = any($1::uuid[]) order by session_id, created_at`,
  [sres.rows.map((r) => r.id)],
);

const existing = new Set<string>(
  existsSync(OUT)
    ? readFileSync(OUT, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l).id)
    : [],
);

for (const s of sres.rows) {
  const msgs = mres.rows.filter((m) => m.session_id === s.id);
  const users = msgs.filter((m) => m.role === "user");
  const coach = msgs.filter((m) => m.role === "assistant" && m.lang === "uz").length;
  const id = `real-${String(s.id).slice(0, 8)}`;
  const skip = users.length < minUser ? "juda qisqa" : existing.has(id) ? "allaqachon bor" : "";
  const preview = (users[0]?.content ?? "").slice(0, 40);
  console.log(`${id} ${s.started_at.toISOString().slice(0, 16)} ${s.status} user=${users.length} coach=${coach} ${skip ? `[o'tkazildi: ${skip}]` : ""} "${preview}"`);

  if (write && !skip) {
    const turns = msgs.map((m) => ({ role: m.role, content: m.content }));
    appendFileSync(OUT, JSON.stringify({ id, source: "real", sessionId: s.id, turns }) + "\n");
  }
}
console.log(write ? "\nYozildi." : "\nFaqat ro'yxat (yozilmadi). Yozish uchun --write qo'shing.");
await pool.end();