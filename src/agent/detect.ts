import { detectByRules } from "./rules.js";
import { classifyStruggle } from "./classifier.js";

export type Detection = {
  struggling: boolean;
  verdict: string;
  signals: string[];
  reason: string;
  usedLlm: boolean;
};

export async function detectStruggle(question: string, text: string): Promise<Detection> {
  const r = detectByRules(text);

  // qoidalar aniq "qiynalyapti" desa, LLM kerak emas
  if (r.verdict === "struggling") {
    return { struggling: true, verdict: r.verdict, signals: r.signals, reason: r.signals.join(", "), usedLlm: false };
  }

  const c = await classifyStruggle(question, text);
  return { struggling: c.struggling, verdict: r.verdict, signals: r.signals, reason: `llm: ${c.reason}`, usedLlm: true };
}