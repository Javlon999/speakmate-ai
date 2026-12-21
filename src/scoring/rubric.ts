import type { z } from "zod";
import { GRAMMAR_TYPES, type UtteranceEvidence } from "./evidence.js";

type Utterance = z.infer<typeof UtteranceEvidence>;
export const RUBRIC_VERSION = 1;
export const WEIGHTS = {
  clean: 1,         // tegishli turda xato yo'q
  minorError: 0.5,  // xato bor, ma'no tushunarli
  brokenMeaning: 0, // xato bor, ma'no buzilgan
} as const;

export const FLUENCY_RULES = {
  fillerLimit: 3,     // shu va undan ko'p filler
  manyFillers: 0.5,
  switchedToUzbek: 0.5,
} as const;

const GRAMMAR_SET: ReadonlySet<string> = new Set(GRAMMAR_TYPES);
const VOCABULARY_SET: ReadonlySet<string> = new Set(["vocabulary"]);
// "other" ikkala to'plamda yo'q: u hech qaysi ballga ta'sir qilmaydi

// Bitta gap uchun 0..1: faqat berilgan turlardagi xatolar hisobga olinadi
function utteranceScore(u: Utterance, types: ReadonlySet<string>): number {
  const errors = u.errors.filter((e) => types.has(e.type));
  if (errors.length === 0) return WEIGHTS.clean;
  if (errors.some((e) => e.meaningBroken)) return WEIGHTS.brokenMeaning;
  return WEIGHTS.minorError;
}

// Sessiya uchun 0..100, gap yo'q bo'lsa null
function scoreByTypes(utterances: Utterance[], types: ReadonlySet<string>): number | null {
   const rated = utterances.filter((u) => !u.fullyUzbek);
  if (rated.length === 0) return null;
  const total = rated.reduce((sum, u) => sum + utteranceScore(u, types), 0);
  return Math.round((total / rated.length) * 100);
}

function fluencyUtteranceScore(u: Utterance): number {
  let score = 1;
  if (u.fillerCount >= FLUENCY_RULES.fillerLimit) score = Math.min(score, FLUENCY_RULES.manyFillers);
  if (u.switchedToUzbek) score = Math.min(score, FLUENCY_RULES.switchedToUzbek);
  return score;
}

export function fluencyScore(utterances: Utterance[]): number | null {
  if (utterances.length === 0) return null;
  const total = utterances.reduce((sum, u) => sum + fluencyUtteranceScore(u), 0);
  return Math.round((total / utterances.length) * 100);
}

export const grammarScore = (u: Utterance[]) => scoreByTypes(u, GRAMMAR_SET);
export const vocabularyScore = (u: Utterance[]) => scoreByTypes(u, VOCABULARY_SET);