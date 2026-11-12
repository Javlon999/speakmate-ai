import { z } from "zod";

const schema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1),
  MODEL_FAST: z.string().default("claude-haiku-5-5"),
  MODEL_QUALITY: z.string().default("claude-sonnet-5"),
  OPENAI_API_KEY: z.string().optional(),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url().optional(),
  QDRANT_URL: z.string().url().optional(),
  REDIS_URL: z.string().url().optional(),
});
export const config = schema.parse(process.env);
