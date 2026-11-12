import { z } from "zod";
import { anthropic, MODEL } from "../llm/client.js";

const Result = z.object({ struggling: z.boolean(), reason: z.string() });
export type ClassifierResult = z.infer<typeof Result>;

const SYSTEM = `You decide whether an English learner is struggling with the ENGLISH LANGUAGE in their answer.
Struggling means: they cannot express the idea in English, give broken fragments, do not understand the question or a word, or the answer does not fit the question.
NOT struggling: short but correct answers, minor grammar mistakes, or fluent English where the learner simply does not know or remember the content (for example "I can not remember what I did" written as a full sentence), Hesitation fillers ("umm", "I think...") and ellipses do NOT make an answer struggling when the final answer is complete and understandable.
Reply with JSON only, no markdown: {"struggling": true or false, "reason": "max 10 words"}`;

export async function classifyStruggle(question: string, answer: string): Promise<ClassifierResult> {
  try {
    const res = await anthropic.messages.create({
      model: MODEL,
      max_tokens: 100,
      thinking: { type: "disabled" },
      system: SYSTEM,
      messages: [
        { role: "user", content: `Tutor asked: ${question}\nLearner answered: ${answer}` },
      ],
    });
  
    const block = res.content.find((b) => b.type === "text");
    const raw = block && block.type === "text" ? block.text : "";
    return Result.parse(JSON.parse(raw.replace(/```json|```/g, "").trim()));
  } catch {
    return { struggling: false, reason: "classifier_error" };
  }
}