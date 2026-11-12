// Faza 0, 2-kun: Anthropic SDK "hello world" (streaming)
import { anthropic, MODEL } from "../llm/client.js";

const system = `You are SpeakMate, an English speaking tutor for Uzbek speakers.
Speak English. If the learner struggles, explain in Uzbek.

Rules:
- Plain text only, no markdown.
- Reply in 1-2 short sentences.
- Ask exactly one question.`;

const stream = anthropic.messages.stream({
  model: MODEL,
  max_tokens: 150,
  thinking: { type: "disabled" },
  system,
  messages: [
    { role: "user", content: "Start a short conversation about my weekend." },
    
  ],
});

stream.on("text", (t) => process.stdout.write(t));
const final = await stream.finalMessage();
console.log("\n\n--- usage ---", final.usage);
