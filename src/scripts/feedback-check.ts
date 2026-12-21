import assert from "node:assert/strict";
import { summarizeEvidence, practiceSlugs } from "../scoring/feedback.js";

type E = { type: any; meaningBroken: boolean };
const u = (errors: E[] = [], extra: Record<string, unknown> = {}) => ({
  messageIndex: 0, errors, fillerCount: 0, switchedToUzbek: false, fullyUzbek: false, ...extra,
});
const art = () => u([{ type: "article", meaningBroken: false }]);

// 1) eng ko'p uchragan tur birinchi, takroriy yozuv bir gapda 1 marta sanaladi
const s1 = summarizeEvidence([
  art(), art(),
  u([{ type: "article", meaningBroken: false }, { type: "article", meaningBroken: false }]),
  u([{ type: "tense", meaningBroken: false }]),
  u(),
]);
assert.deepEqual(s1.weak, [{ type: "article", count: 3 }, { type: "tense", count: 1 }]);
assert.equal(s1.clean, 1);
assert.equal(s1.utterances, 5);

// 2) teng holatda tartib: tense article'dan oldin
const s2 = summarizeEvidence([art(), u([{ type: "tense", meaningBroken: false }])]);
assert.deepEqual(s2.weak.map((w) => w.type), ["tense", "article"]);

// 3) "other" va vocabulary: other sanalmaydi, gap "xatosiz" hisoblanadi
const s3 = summarizeEvidence([u([{ type: "other", meaningBroken: true }]), u([{ type: "vocabulary", meaningBroken: false }])]);
assert.equal(s3.clean, 1);
assert.deepEqual(s3.weak, [{ type: "vocabulary", count: 1 }]);

// 4) butunlay o'zbekcha gap baholanmaydi, lekin o'zbekcha sifatida sanaladi
const s4 = summarizeEvidence([u([], { switchedToUzbek: true, fullyUzbek: true }), art()]);
assert.equal(s4.rated, 1);
assert.equal(s4.uzbek, 1);
assert.deepEqual(s4.weak, [{ type: "article", count: 1 }]);

// 5) xato yo'q
assert.deepEqual(summarizeEvidence([u(), u()]).weak, []);

// 6) tavsiya slug'lari: har tur uchun birinchisi, takrorsiz
assert.deepEqual(practiceSlugs([{ type: "article" }, { type: "tense" }]), ["article-missing", "past-simple"]);
assert.deepEqual(practiceSlugs([{ type: "other" }]), []);

// 7) bir xil dalil, bir xil natija
assert.deepEqual(summarizeEvidence([art(), u()]), summarizeEvidence([art(), u()]));

console.log("feedback-check: hammasi o'tdi");
