import { detectByRules, type RuleVerdict } from "../agent/rules.js";

const cases: { id: string; text: string; expected: RuleVerdict }[] = [
  { id: "s01", text: "I went to the village with my family and we cooked plov.", expected: "ok" },
  { id: "s02", text: "I don't know how to say...", expected: "struggling" },
  { id: "s03", text: "Men dam olish kuni... uhm... went to... qishloq.", expected: "struggling" },
  { id: "s04", text: "Work. Computer.", expected: "unsure" },
  { id: "s05", text: "I am a developer. I build websites for clients.", expected: "ok" },
  { id: "s06", text: "My father he work in bank and my mother is teacher.", expected: "ok" },
  { id: "s07", text: "Tushunmadim, nima deyapsiz?", expected: "struggling" },
  { id: "s10", text: "Yes, I do.", expected: "ok" },
  { id: "s11", text: "Plov.", expected: "unsure" },
  { id: "s12", text: "Umm... I think... I like... reading books. Umm, yes, I read books every evening.", expected: "ok" },
  { id: "s13", text: "I wake up at 7, I go to work, and in evening I come back home and I watch TV.", expected: "ok" },
  { id: "s16", text: "Non. Choy.", expected: "struggling" },
  { id: "s18", text: "Yordam bera olasizmi, bilmayapman nima deyishni.", expected: "struggling" },
  { id: "s19", text: "It was... umm... umm... very... umm... I don't remember the word... umm...", expected: "struggling" },
];


let pass = 0;
for (const c of cases) {
  const r = detectByRules(c.text);
  const ok = r.verdict === c.expected;
  if (ok) pass++;
  console.log(`${ok ? "OK  " : "FAIL"} ${c.id}: ${r.verdict} [${r.signals.join(", ")}] (kutilgan: ${c.expected})`);
}
console.log(`\n${pass}/${cases.length} to'g'ri`);