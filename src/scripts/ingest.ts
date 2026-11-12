// Bilim bo'laklarini embedding qilib knowledge_chunks ga yozadi (qayta ishga tushirsa yangilaydi).
import { readFileSync } from "node:fs";
import { pool } from "../db/pool.js";
import { openaiEmbed } from "../adapters/embed.js";

type Chunk = { slug: string; topic: string; level: string; title: string; content: string };

const files = ["chunks.json", "chunks-extra.json"];

const chunks: Chunk[] = files.flatMap((f) =>
  JSON.parse(readFileSync(new URL(`../rag/${f}`, import.meta.url), "utf8"))
);

const slugs = chunks.map((c) => c.slug);
if (new Set(slugs).size !== slugs.length) throw new Error("Takroriy slug bor");
// Embedding sarlavha va matn birgalikda olinadi
const vectors = await openaiEmbed.embed(chunks.map((c) => `${c.title}\n${c.content}`));

for (const [i, c] of chunks.entries()) {
  const vec = `[${vectors[i]!.join(",")}]`;
  await pool.query(
    `insert into knowledge_chunks (slug, topic, level, title, content, embedding)
     values ($1, $2, $3, $4, $5, $6::vector)
     on conflict (slug) do update
       set topic = excluded.topic, level = excluded.level, title = excluded.title,
           content = excluded.content, embedding = excluded.embedding`,
    [c.slug, c.topic, c.level, c.title, c.content, vec]
  );
}

console.log(`${chunks.length} ta chunk yozildi`);
await pool.end();
