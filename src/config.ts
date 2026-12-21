import { z } from "zod";

const schema = z.object({
  ANTHROPIC_API_KEY: z.string().min(1).optional(),
  MODEL_FAST: z.string().default("claude-haiku-5-5"),
  MODEL_QUALITY: z.string().default("claude-sonnet-5-5"),
  OPENAI_API_KEY: z.string().optional(),
  PORT: z.coerce.number().default(3000),
  DATABASE_URL: z.string().url().optional(),
  PGBOSS_DATABASE_URL: z.string().url().optional(),
});
export const config = schema.parse(process.env);
export const configKeys = Object.keys(schema.shape);

// Kalitlar import paytida emas, ishlatilganda tekshiriladi
export function requireConfig(key: "ANTHROPIC_API_KEY" | "DATABASE_URL"): string {
  const v = config[key];
  if (!v) throw new Error(`${key} .env da yo'q`);
  return v;
}
