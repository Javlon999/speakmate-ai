import { pool } from "../db/pool.js";
import { openaiEmbed } from "../adapters/embed.js";
import { searchByVector } from "../rag/retrieve.js";

// [agent savoli (sintetik), foydalanuvchi gapi, kutilgan slug]
const cases: [string, string, string][] = [
  // nazorat: agent savoli mavzusiz yoki boshqa mavzuda
  ["What does your sister do?", "She is engineer", "article-missing"],
  ["Where do you live?", "Where you are going?", "question-formation"],
  ["What did you do yesterday?", "I have two brother", "plural-nouns"],
  ["Tell me about your family.", "We goed to the park", "past-simple"],
];

for (const [agent, user, slug] of cases) {
  const [v1, v2] = await openaiEmbed.embed([user, `${agent} ${user}`]);
  for (const [label, vec] of [["faqat user", v1], ["agent+user", v2]] as const) {
    const all = await searchByVector(vec!, 33);
    const i = all.findIndex((c) => c.slug === slug);
    console.log(`${label.padEnd(10)} ${slug}: o'rin ${i + 1}/33, sim ${all[i]?.sim.toFixed(2)} | top1=${all[0]!.slug}`);
  }
}
await pool.end();