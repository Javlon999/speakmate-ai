import { readFileSync } from "node:fs";

const load = (f) =>
  readFileSync(f, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));

const sessions = load("src/eval/scoring.jsonl").filter((s) => s.source === "real");
const cut = (t, n) => (t.length > n ? t.slice(0, n) + "..." : t);

for (const s of sessions) {
  console.log(`\n=== ${s.id}`);
  let tutor = "";
  let idx = 0;
  for (const t of s.turns) {
    if (t.role === "assistant") { tutor = t.content; continue; }
    const l = s.labels[idx];
    console.log(`#${idx} TUTOR: ${cut(tutor, 110)}`);
    console.log(`   LEARNER: ${t.content}`);
    console.log(`   belgi: types=[${l.types}] meaningBroken=${l.meaningBroken ? "y" : "n"} filler=${l.fillerCount} uz=${l.switchedToUzbek ? "y" : "n"}${l.uncertain ? " ?" : ""}`);
    idx++;
  }
}
