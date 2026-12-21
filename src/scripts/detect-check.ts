import { detectStruggle } from "../agent/detect.js";

const [question, answer] = process.argv.slice(2);
if (!question || !answer) throw new Error('Foydalanish: detect-check "<tutor savoli>" "<javob>"');

for (let i = 1; i <= 3; i++) {
  const d = await detectStruggle(question, answer);
  console.log(`${i}: struggling=${d.struggling} | verdict=${d.verdict} | signals=[${d.signals}] | llm=${d.usedLlm} | ${d.reason}`);
}