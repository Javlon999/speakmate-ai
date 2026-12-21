import { z } from "zod";

export const ClientMessage = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("session.start"),
    topic: z.string().optional(),
  }),
  z.object({
    type: z.literal("text"),
    sessionId: z.string().uuid(),
    text: z.string().min(1),
  }),
  z.object({
    type: z.literal("session.end"),
    sessionId: z.string().uuid(),
  }),
  z.object({
    type: z.literal("audio"),
    sessionId: z.string().uuid(),
    data: z.string().base64("should be format like audio base64"),
  }),
])

export const ServerMessage = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("session.started"),
    sessionId: z.string().uuid(),
  }),
  z.object({
    type: z.literal("text.delta"),
    text: z.string(),
  }),
  z.object({
    type: z.literal("text.done"),
    text: z.string(),
  }),
  z.object({
    type: z.literal("session.ended"),
    sessionId: z.string().uuid(),
  }),
  // Baholash tugadi. Ball null bo'lsa, o'sha mezon baholanmadi (masalan, hamma gap o'zbekcha)
  z.object({
    type: z.literal("score.ready"),
    sessionId: z.string().uuid(),
    fluency: z.number().int().nullable(),
    grammar: z.number().int().nullable(),
    vocabulary: z.number().int().nullable(),
  }),
  // Baholash xato bilan tugadi (ball keyinroq GET /sessions/:id/score orqali olinishi mumkin)
  z.object({
    type: z.literal("score.failed"),
    sessionId: z.string().uuid(),
  }),
  // Sonnet feedback tayyor (null = yaratib bo'lmadi, ball baribir bor)
  z.object({
    type: z.literal("feedback.ready"),
    sessionId: z.string().uuid(),
    feedback: z.string().nullable(),
  }),
  z.object({
    type: z.literal("error"),
    message: z.string(),
  }),
]);

export type ServerMessage = z.infer<typeof ServerMessage>;

export type ClientMessage = z.infer<typeof ClientMessage>;
