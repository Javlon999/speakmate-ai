import { pool } from "../db/pool.js";
import { scoreSession } from "../scoring/score-session.js";
import { ensureFeedback } from "../scoring/feedback.js";

const arg = process.argv[2]?.replace(/^real-/, "");
if (!arg) throw new Error("Foydalanish: score-session <sessiya id yoki boshi> [--force] [--feedback-again]");
const force = process.argv.includes("--force");
const feedbackAgain = process.argv.includes("--feedback-again");

const found = await pool.query("select id from sessions where id::text like $1", [`${arg}%`]);
if (found.rows.length !== 1) throw new Error(`${found.rows.length} ta sessiya topildi: aniqroq id bering`);
const id = found.rows[0].id as string;

const r = await scoreSession(id, { force });
console.log(
  `${id.slice(0, 8)}: Grammar ${r.grammar} Vocabulary ${r.vocabulary} Fluency ${r.fluency} | ` +
  `${r.usedStoredEvidence ? "saqlangan dalildan" : "yangi dalil"} | ${r.ms} ms`,
);

const t0 = Date.now();
const fb = await ensureFeedback(id, { force: feedbackAgain });
console.log(`\nFeedback (${Date.now() - t0} ms):\n${fb}`);
await pool.end();
