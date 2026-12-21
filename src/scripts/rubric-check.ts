import assert from "node:assert/strict";
import { fluencyScore, grammarScore, vocabularyScore } from "../scoring/rubric.js";

type E = { type: any; meaningBroken: boolean };
const u = (errors: E[] = []) => ({
  messageIndex: 0,
  errors,
  fillerCount: 0,
  switchedToUzbek: false,
  fullyUzbek: false,
});
const uz = () => ({ ...u(), switchedToUzbek: true, fullyUzbek: true });
const f = (fillerCount: number, switchedToUzbek = false) => ({ ...u(), fillerCount, switchedToUzbek });

const clean = () => u();
const minor = () => u([{ type: "agreement", meaningBroken: false }]);
const broken = () => u([{ type: "tense", meaningBroken: true }]);

// 1) kelishilgan misol: 6 xatosiz, 3 kichik xato, 1 buzilgan -> 75
assert.equal(
  grammarScore([...Array(6).fill(0).map(clean), ...Array(3).fill(0).map(minor), broken()]),
  75,
);

// 2) bo'sh sessiya
assert.equal(grammarScore([]), null);
assert.equal(vocabularyScore([]), null);
assert.equal(fluencyScore([]), null);

// 3) faqat vocabulary xatosi Grammar'ni tushirmaydi, meaningBroken bo'lsa ham
assert.equal(grammarScore([u([{ type: "vocabulary", meaningBroken: true }])]), 100);

// 4) bir gapda ikki xato: kichik + buzuvchi -> 0
assert.equal(grammarScore([u([
  { type: "article", meaningBroken: false },
  { type: "tense", meaningBroken: true },
])]), 0);

// 5) bir xil dalil, bir xil ball
const s = [clean(), minor(), broken()];
assert.equal(grammarScore(s), grammarScore(s));

// 6) vocabulary: faqat vocabulary xatolari ta'sir qiladi
assert.equal(vocabularyScore([u([{ type: "vocabulary", meaningBroken: false }])]), 50);
assert.equal(vocabularyScore([u([{ type: "vocabulary", meaningBroken: true }])]), 0);
assert.equal(vocabularyScore([u([{ type: "tense", meaningBroken: true }])]), 100);

// 7) "other" ikkala ballga ta'sir qilmaydi
const o = u([{ type: "other", meaningBroken: true }]);
assert.equal(grammarScore([o]), 100);
assert.equal(vocabularyScore([o]), 100);

// 8) auxiliary Grammar'ga kiradi
assert.equal(grammarScore([u([{ type: "auxiliary", meaningBroken: false }])]), 50);

// 9) Fluency
assert.equal(fluencyScore([f(0)]), 100);
assert.equal(fluencyScore([f(2)]), 100);              // chegaradan past
assert.equal(fluencyScore([f(3)]), 50);               // chegara
assert.equal(fluencyScore([f(0, true)]), 50);         // o'zbekcha
assert.equal(fluencyScore([f(5, true)]), 50);         // ikkalasi: yig'ilmaydi
assert.equal(fluencyScore([f(0), f(0, true)]), 75);

// 10) to'liq o'zbekcha gap: Grammar va Vocabulary o'rtachasiga kirmaydi, Fluency'da 0.5
assert.equal(grammarScore([clean(), uz()]), 100);
assert.equal(grammarScore([broken(), uz()]), 0);
assert.equal(grammarScore([uz()]), null);
assert.equal(vocabularyScore([uz()]), null);
assert.equal(fluencyScore([uz()]), 50);

console.log("rubric-check: hammasi o'tdi");