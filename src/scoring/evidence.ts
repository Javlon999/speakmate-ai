import { z } from "zod";
export const ErrorType = z.enum([
  "article",        // a/an/the tushib qolgan yoki noto'g'ri
  "tense",          // zamon: goed, I go yesterday
  "agreement",      // he go (3-shaxs -s), I has
  "word_order",     // Where you are going?
  "plural",         // two brother
  "preposition",    // in/on/at xatosi
  "vocabulary",     // noto'g'ri yoki mos kelmaydigan so'z
  "other",
]);

export const GRAMMAR_TYPES = new Set<z.infer<typeof ErrorType>>([
  "article", "tense", "agreement", "word_order", "plural", "preposition",
]);

// Bitta foydalanuvchi gapi uchun dalil
export const UtteranceEvidence = z.object({
  messageIndex: z.number().int(),
  errors: z.array(z.object({
    type: ErrorType,
    meaningBroken: z.boolean(),
  })),
  fillerCount: z.number().int().min(0),
  switchedToUzbek: z.boolean(),
});

export const SessionEvidence = z.array(UtteranceEvidence);