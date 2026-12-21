import { readFileSync } from "node:fs";
import { grammarScore, vocabularyScore, fluencyScore } from "../scoring/rubric.js";
import { GRAMMAR_TYPES } from "../scoring/evidence.js"; 
import type { Evidence } from "../scoring/extract.js";
import { buildEvidence } from "../scoring/pipeline.js";

type Label = {
  messageIndex: number;
  meaningBroken: boolean;
  types: string[];
  fillerCount: number;
  switchedToUzbek: boolean;
  uncertain?: boolean; 
  fullyUzbek?: boolean
};
type Session = { id: string; source?: string; turns: { role: "user" | "assistant"; content: string }[]; labels: Label[] };
type Ev = Evidence[number];

const allSessions: Session[] = readFileSync(new URL("../eval/scoring.jsonl", import.meta.url), "utf8")
  .split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));
const only = process.argv.find((a) => a.startsWith("--only="))?.split("=")[1];
const sessions = allSessions.filter((s) => !only || s.source === only);
const runs = Number(process.argv.find((a) => a.startsWith("--runs="))?.split("=")[1] ?? 1);

// Belgilarni dalil formatiga o'tkazamiz (meaningBroken gap darajasida, xatolarga tarqatiladi)
const goldEvidence = (labels: Label[]): Evidence =>
  labels.map((l) => ({
    messageIndex: l.messageIndex,
    errors: l.types.length
      ? l.types.map((type) => ({ type: type as any, meaningBroken: l.meaningBroken }))
      : l.meaningBroken ? [{ type: "other" as const, meaningBroken: true }] : [],
    fillerCount: l.fillerCount,
    switchedToUzbek: l.switchedToUzbek,
    fullyUzbek: l.fullyUzbek === true,
  }));

const fields: Record<string, (e: Ev) => boolean | number> = {
  "grammar xato bor": (e) => e.errors.some((x) => GRAMMAR_TYPES.has(x.type)),
  "vocabulary xato bor": (e) => e.errors.some((x) => x.type === "vocabulary"),
  "meaningBroken": (e) => e.errors.some((x) => x.meaningBroken),
  "filler soni": (e) => e.fillerCount,
  "o'zbekcha": (e) => e.switchedToUzbek,
  "fullyUzbek": (e) => e.fullyUzbek,
};

for (let run = 1; run <= runs; run++) {
  console.log(`\n=== ${run}-yurgizish`);
  const agree: Record<string, number> = Object.fromEntries(Object.keys(fields).map((k) => [k, 0]));
  let total = 0;
  let uncertainCount = 0;

  for (const s of sessions) {
    const gold = goldEvidence(s.labels);
    let got: Evidence;
      try {
      got = await buildEvidence(s.turns);
    } catch (err) {
      console.log(`${s.id}: buildEvidence xato: ${String(err).slice(0, 120)}`);
      continue;
    }

    gold.forEach((g, i) => {
      const h = got[i]!;
      const unc = s.labels[i]!.uncertain === true;
      if (unc) uncertainCount++;
      else total++;
      for (const [name, f] of Object.entries(fields)) {
        if (f(g) === f(h)) {
          if (!unc) agree[name]!++;
        } else {
                    console.log(`  ${s.id}#${i}${unc ? " (?)" : ""} ${name}: belgi=${f(g)} haiku=${f(h)} | belgi turlari=[${s.labels[i]!.types}] haiku turlari=[${h.errors.map((x) => x.type)}]`);
        }
      }
    });

    const pair = (fn: (e: Evidence) => number | null) => `${fn(gold)} / ${fn(got)}`;
    console.log(`${s.id} ball (belgi / haiku): Grammar ${pair(grammarScore)}, Vocabulary ${pair(vocabularyScore)}, Fluency ${pair(fluencyScore)}`);
  }

  console.log(`\nMos kelish (${total} aniq gap; ${uncertainCount} ikkilangan gap hisobga kirmaydi):`);
  for (const [name, n] of Object.entries(agree)) console.log(`  ${name}: ${n}/${total}`);
}
