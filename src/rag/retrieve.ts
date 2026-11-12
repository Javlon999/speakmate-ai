import { pool } from "../db/pool.js";
import { openaiEmbed } from "../adapters/embed.js";

export type RetrievedChunk = {
  slug: string;
  topic: string;
  title: string;
  content: string;
  sim: number;
};

// Tayyor vektor bo'yicha qidiradi. topics berilsa, faqat shu kategoriyalar ichida.
export async function searchByVector(
  vec: number[],
  k = 3,
  topics?: string[]
): Promise<RetrievedChunk[]> {
  const res = await pool.query(
    `select slug, topic, title, content, 1 - (embedding <=> $1::vector) as sim
     from knowledge_chunks
     where ($3::text[] is null or topic = any($3))
     order by embedding <=> $1::vector
     limit $2`,
    [`[${vec.join(",")}]`, k, topics ?? null]
  );
  return res.rows.map((r) => ({
    slug: r.slug,
    topic: r.topic,
    title: r.title,
    content: r.content,
    sim: Number(r.sim),
  }));
}

// Matn bo'yicha qidiradi: avval embedding, keyin searchByVector
export async function retrieveChunks(
  query: string,
  k = 3,
  topics?: string[]
): Promise<RetrievedChunk[]> {
  const t0 = Date.now();
  const [vec] = await openaiEmbed.embed([query]);
  const t1 = Date.now();
  const chunks = await searchByVector(vec!, k, topics);
  console.log(`retrieve timing: embed ${t1 - t0}ms, db ${Date.now() - t1}ms`);
  return chunks;
}
