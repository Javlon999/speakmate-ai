import { z } from "zod";
export const ErrorType = z.enum([
  "article",
  "tense",
  "agreement",
  "auxiliary",
  "word_order",
  "plural",
  "preposition",
  "vocabulary",
  "other",
]);

export const GRAMMAR_TYPES = new Set<z.infer<typeof ErrorType>>([
  "article", "tense", "agreement", "auxiliary", "word_order", "plural", "preposition",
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
  fullyUzbek: z.boolean().default(false),
});

export const SessionEvidence = z.array(UtteranceEvidence);