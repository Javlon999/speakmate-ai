import { extractEvidence, type SessionTurn } from "../scoring/extract.js";
import { grammarScore, vocabularyScore, fluencyScore } from "../scoring/rubric.js";

const turns: SessionTurn[] = [
  { role: "assistant", content: "What did you do yesterday?" },
  { role: "user", content: "I school yesterday" },
  { role: "assistant", content: "Tell me about your family." },
  { role: "user", content: "My father work in bank. Umm, he is, uh, engineer" },
  { role: "assistant", content: "Do you like your job?" },
  { role: "user", content: "Ha, lekin juda charchayman" },
  { role: "assistant", content: "What do you do on weekends?" },
  { role: "user", content: "I usually go to the park with my friends." },
  { role: "assistant", content: "Why did you choose this job?" },
  { role: "user", content: "Because money and the job is near house" },
  { role: "assistant", content: "Why did you choose this job?" },
  { role: "user", content: "Because I job the when family not so" },
  { role: "assistant", content: "What does your brother do?" },
  { role: "user", content: "He hospital the work people" },
];

for (let run = 1; run <= 3; run++) {
  const ev = await extractEvidence(turns);
  console.log(`--- ${run}-yurgizish`);
  console.log(JSON.stringify(ev));
  console.log("Grammar", grammarScore(ev), "Vocabulary", vocabularyScore(ev), "Fluency", fluencyScore(ev));
}