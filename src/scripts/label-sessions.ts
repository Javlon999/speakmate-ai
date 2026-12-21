import { readFileSync, appendFileSync, existsSync } from "node:fs";
import * as readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";

const SRC = new URL("../eval/scoring-sessions.jsonl", import.meta.url);
const OUT = new URL("../eval/scoring.jsonl", import.meta.url);
const TYPES = ["article", "tense", "agreement", "auxiliary", "word_order", "plural", "preposition", "vocabulary", "other"];

type Turn = { role: "user" | "assistant"; content: string };
type Session = { id: string; source: string; turns: Turn[] };

const load = (u: URL): any[] =>
  existsSync(u) ? readFileSync(u, "utf8").split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l)) : [];

const sessions: Session[] = load(SRC);
const done = new Set(load(OUT).map((s) => s.id));
const rl = readline.createInterface({ input, output });

async function ask(q: string): Promise<string> {
  const a = (await rl.question(q)).trim();
  if (a.toLowerCase() === "q") { rl.close(); process.exit(0); }
  return a;
}

async function askTypes(): Promise<string[]> {
  while (true) {
    const raw = await ask(`xato turlari [${TYPES.join(", ")}] (vergul bilan, bo'sh = xato yo'q): `);
    const types = raw.split(",").map((x) => x.trim()).filter(Boolean);
    const bad = types.filter((t) => !TYPES.includes(t));
    if (bad.length === 0) return types;
    console.log("Noma'lum tur:", bad.join(", "));
  }
}

console.log("Har savolda 'q' yozsangiz chiqib ketasiz. Tugagan sessiyalar saqlanadi.");
for (const s of sessions) {
  if (done.has(s.id)) continue;
  console.log(`\n=== ${s.id} (${s.source}) ===`);
  let tutor = "";
  let idx = 0;
  const labels: object[] = [];
  for (const t of s.turns) {
    if (t.role === "assistant") { tutor = t.content; continue; }
    console.log(`\nTutor:   ${tutor}\nLearner: ${t.content}`);
    const meaningBroken = (await ask("meaningBroken? savolni hisobga olib (y/n): ")).toLowerCase() === "y";
    const types = await askTypes();
    const fillerCount = parseInt(await ask("filler soni (um, uh...) [0]: "), 10) || 0;
    const switchedToUzbek = (await ask("o'zbekcha so'z/gap bormi? (y/n): ")).toLowerCase() === "y";
    const fullyUzbek = switchedToUzbek && (await ask("butun gap o'zbekchami (ingliz gapi yo'q)? (y/n): ")).toLowerCase() === "y";
    const uncertain = (await ask("ikkilanyapsizmi? (y/n) [n]: ")).toLowerCase() === "y";
    labels.push({ messageIndex: idx++, meaningBroken, types, fillerCount, switchedToUzbek, fullyUzbek, uncertain: uncertain || undefined });
  }
  appendFileSync(OUT, JSON.stringify({ ...s, labels }) + "\n");
}
rl.close();
console.log("Hammasi belgilandi.");