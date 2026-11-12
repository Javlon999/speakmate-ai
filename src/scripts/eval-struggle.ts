// Struggle detector eval: npm run eval:struggle
// Haqiqiy ilova ishlatadigan detectStruggle() ni sinaydi (qoidalar + LLM).
import { readFileSync } from "node:fs";
import { detectStruggle } from "../agent/detect.js";

type Case = {
  id: string;
  question: string;
  text: string;
  struggle: boolean;
  difficulty: "clear" | "borderline";
};

const cases: Case[] = readFileSync(new URL("../eval/struggle.jsonl", import.meta.url), "utf8")
  .split("\n")
  .filter((l) => l.trim())
  .map((l) => JSON.parse(l));

let correct = 0, falsePos = 0, falseNeg = 0, llmCalls = 0;
const byDiff: Record<string, { ok: number; n: number }> = {};

for (const c of cases) {
  const d = await detectStruggle(c.question, c.text);
  const predicted = d.struggling;
  const how = d.usedLlm ? `llm (${d.reason})` : "rules";
  if (d.usedLlm) llmCalls++;

  const ok = predicted === c.struggle;
  if (ok) correct++;
  else if (predicted) falsePos++;
  else falseNeg++;

  byDiff[c.difficulty] ??= { ok: 0, n: 0 };
  byDiff[c.difficulty]!.n++;
  if (ok) byDiff[c.difficulty]!.ok++;

  console.log(`${ok ? "OK  " : "FAIL"} ${c.id} [${c.difficulty}] kutilgan=${c.struggle} natija=${predicted} via ${how}`);
}

console.log(`\nAniqlik: ${correct}/${cases.length}`);
console.log(`False positive (keraksiz coach): ${falsePos}`);
console.log(`False negative (qiynalganini sezmadi): ${falseNeg}`);
console.log(`LLM chaqiruvlari: ${llmCalls}/${cases.length}`);
for (const [d, v] of Object.entries(byDiff)) console.log(`  ${d}: ${v.ok}/${v.n}`);