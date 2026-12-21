import type { z } from "zod";
import type { ErrorType } from "./evidence.js";

export type ErrorTypeName = z.infer<typeof ErrorType>;

// Xato turi -> bilim bazasidagi chunk slug'lari (birinchisi asosiy tavsiya).
// Slug'lar knowledge_chunks dan olingan; ro'yxatda yo'q slug avtomatik tashlab yuboriladi.
export const PRACTICE_SLUGS: Record<ErrorTypeName, string[]> = {
  article: ["article-missing", "article-a-an"],
  tense: ["past-simple", "irregular-past-verbs"],
  agreement: ["third-person-s", "be-plus-verb"],
  auxiliary: ["question-formation", "be-plus-verb"],
  word_order: ["word-order", "question-formation"],
  plural: ["plural-nouns", "uncountable-nouns"],
  preposition: ["prepositions-place", "prepositions-time"],
  vocabulary: ["phrase-ask-meaning"],
  other: [],
};

// Feedback uchun o'zbekcha nomlar
export const TYPE_UZ: Record<ErrorTypeName, string> = {
  article: "artikl (a/an/the)",
  tense: "fe'l zamoni",
  agreement: "ega va fe'l moslashuvi (he goes)",
  auxiliary: "yordamchi fe'l (do/does/am/is/are)",
  word_order: "gapda so'z tartibi",
  plural: "ko'plik shakli",
  preposition: "predloglar (in/on/at/to)",
  vocabulary: "so'z tanlash",
  other: "boshqa",
};

// Teng holatda tanlash tartibi (natija har safar bir xil bo'lishi uchun)
export const TYPE_PRIORITY: ErrorTypeName[] = [
  "tense", "article", "agreement", "auxiliary", "word_order", "plural", "preposition", "vocabulary", "other",
];
