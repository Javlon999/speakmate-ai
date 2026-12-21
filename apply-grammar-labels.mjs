import { readFileSync, writeFileSync, copyFileSync, existsSync } from "node:fs";

const FILE = "src/eval/scoring.jsonl";

// [sessiya#gap]: { starts: gap matnining boshi (moslikni tekshirish uchun), types, unc: ikkilangan, note: sabab }
const FIX = {
  "real-f40f34a4#0": { starts: "Hello, last weekend", types: ["article"], unc: false, note: "went to cinema: article missing (the cinema)" },
  "real-f40f34a4#1": { starts: "it was called", types: [], unc: false, note: "no grammar error (capitalization is ignored)" },
  "real-f40f34a4#2": { starts: "I like it's", types: ["vocabulary", "other"], unc: true, note: "it's instead of its (no possessive type); scenario and video graphs are wrong words" },
  "real-f40f34a4#3": { starts: "the scene when", types: [], unc: false, note: "scene when is acceptable" },
  "real-f40f34a4#4": { starts: "I was emotionally", types: ["tense"], unc: false, note: "it just gone: verb form/tense (went or was gone)" },

  "real-1f9a9e1c#0": { starts: "hey, I worked", types: [], unc: false, note: "English part is correct; Uzbek words are not English errors" },
  "real-1f9a9e1c#1": { starts: "I worked with", types: ["article"], unc: false, note: "saw chiroyli girl: article missing (a ... girl)" },
  "real-1f9a9e1c#2": { starts: "I builld", types: ["article"], unc: false, note: "built website: article missing; spelling ignored" },
  "real-1f9a9e1c#3": { starts: "bu sir", types: [], unc: false, note: "I can not tell you is correct" },
  "real-1f9a9e1c#4": { starts: "I cant", types: [], unc: false, note: "correct (apostrophes are punctuation)" },
  "real-1f9a9e1c#5": { starts: "I like play", types: ["other"], unc: true, note: "like play: verb pattern (playing / to play), no such type" },

  "real-f8cbb4c1#0": { starts: "played football", types: [], unc: false, note: "natural short answer" },
  "real-f8cbb4c1#1": { starts: "with my friends", types: [], unc: false, note: "natural short answer" },
  "real-f8cbb4c1#2": { starts: "I do not know", types: [], unc: false, note: "correct" },
  "real-f8cbb4c1#3": { starts: "do not know", types: ["other"], unc: true, note: "subject I dropped; acceptable in casual speech" },
  "real-f8cbb4c1#4": { starts: "and watched", types: ["article"], unc: false, note: "watched movie: article missing" },

  "real-1d1f2e7f#0": { starts: "hi, I sleep", types: ["tense"], unc: false, note: "present instead of past (last weekend)" },
  "real-1d1f2e7f#1": { starts: "I do not know 5", types: ["other"], unc: true, note: "structure unclear (probably I don't know, 5 hours)" },
  "real-1d1f2e7f#2": { starts: "then I go", types: ["tense", "word_order"], unc: false, note: "go instead of went; to food eat instead of to eat food" },
  "real-1d1f2e7f#3": { starts: "I ate lunch", types: [], unc: false, note: "correct" },
  "real-1d1f2e7f#4": { starts: "in public", types: ["vocabulary"], unc: false, note: "public service is the wrong phrase for a place to eat" },
  "real-1d1f2e7f#5": { starts: "I ate on street", types: ["vocabulary", "preposition"], unc: true, note: "on street station: unclear (on the street / at the station)" },

  "real-e4afad54#0": { starts: "I like playing", types: ["tense"], unc: true, note: "sentence is correct; present does not answer a past question (relevance, not grammar)" },
  "real-e4afad54#1": { starts: "and sometimes", types: ["preposition"], unc: false, note: "go to swimming: go swimming" },
  "real-e4afad54#2": { starts: "weekend I like", types: ["preposition"], unc: false, note: "weekend needs on/at; spelling ignored" },
  "real-e4afad54#3": { starts: "everyday", types: [], unc: false, note: "no grammar error (everyday is spelling)" },
  "real-e4afad54#4": { starts: "then go walking", types: ["word_order"], unc: false, note: "scrambled order (then I want to go walking and eat)" },
};

const text = readFileSync(FILE, "utf8");
const sessions = text.split("\n").filter((l) => l.trim()).map((l) => JSON.parse(l));

let changed = 0;
for (const [key, fix] of Object.entries(FIX)) {
  const [sid, idxStr] = key.split("#");
  const idx = Number(idxStr);
  const s = sessions.find((x) => x.id === sid);
  if (!s) throw new Error(`${sid} topilmadi`);
  const learner = s.turns.filter((t) => t.role === "user")[idx]?.content ?? "";
  if (!learner.startsWith(fix.starts)) {
    throw new Error(`${key}: gap mos emas. Kutilgan "${fix.starts}", faylda "${learner.slice(0, 40)}"`);
  }
  const label = s.labels[idx];
  const before = `[${label.types}]${label.uncertain ? " ?" : ""}`;
  label.types = fix.types;
  if (fix.unc) label.uncertain = true;
  else delete label.uncertain;
  label.note = fix.note;
  const after = `[${label.types}]${label.uncertain ? " ?" : ""}`;
  if (before !== after) changed++;
  console.log(`${key}  ${before} -> ${after}`);
}
for (const s of sessions) {
  if (s.source === "real") s.labelNote = "grammar types relabeled by Claude after seeing Haiku output; not an independent test";
}

if (!existsSync(FILE + ".bak2")) copyFileSync(FILE, FILE + ".bak2"); // asl nusxa faqat birinchi marta saqlanadi
writeFileSync(FILE, sessions.map((s) => JSON.stringify(s)).join("\n") + "\n");
console.log(`\n${changed} gapda o'zgardi. Eski nusxa: ${FILE}.bak2`);
