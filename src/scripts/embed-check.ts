import { openaiEmbed } from "../adapters/embed.js";

const cos = (a: number[], b: number[]) => {
  let dot = 0, na = 0, nb = 0;
  for (let i = 0; i < a.length; i++) {
    dot += a[i]! * b[i]!;
    na += a[i]! ** 2;
    nb += b[i]! ** 2;
  }
  return dot / (Math.sqrt(na) * Math.sqrt(nb));
};

const texts = [
  "I cook yesterday",
  "Past Simple o'tgan zamonda tugagan ish-harakatni bildiradi. Odatiy xato: I cook yesterday emas, I cooked yesterday.",
  "Plov, non va choy o'zbek dasturxonidagi asosiy taomlar.",
];

const [q, past, food] = await openaiEmbed.embed(texts);
console.log("o'lcham:", q!.length);
console.log("savol ~ Past Simple:", cos(q!, past!).toFixed(3));
console.log("savol ~ Ovqat:", cos(q!, food!).toFixed(3));