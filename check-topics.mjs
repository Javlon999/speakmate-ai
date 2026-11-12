import { readFileSync } from "node:fs";

const load = (f) => JSON.parse(readFileSync(`src/rag/${f}`, "utf8"));
const a = [...load("chunks.json"), ...load("chunks-extra.json")];

const counts = {};
for (const x of a) counts[x.topic] = (counts[x.topic] || 0) + 1;
console.log(counts);

console.log(
  a.filter((x) => x.slug.startsWith("phrase")).map((x) => `${x.slug}  ${x.topic}`).join("\n"),
);