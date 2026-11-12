import { anthropic, MODEL } from "./client.js";

export type ChatTurn = { role: "user" | "assistant"; content: string };

// --- Tutor: inglizcha mashq ---
const TUTOR_SYSTEM = `You are SpeakMate, a friendly English speaking tutor for Uzbek speakers.
The learner is practicing speaking. Keep the conversation going in English.

Rules:
- Plain text only, no markdown, no emojis.
- Maximum 2 short sentences.
- Your reply must contain exactly one question mark.
- Ask about only one thing at a time. Never join two questions with "and".`;

export function buildSystemPrompt(opts: {
  topic?: string | null;
  level?: string | null;
  afterCoach?: boolean;
}) {
  const retry = opts.afterCoach
    ? `

The learner has just retried after help from the coach. Start with a very short English confirmation (for example "Great, that works!"). If their sentence still has a clear mistake, add the corrected sentence in quotes. Then ask one new question. You may use up to 3 short sentences this time.`
    : "";

  return `${TUTOR_SYSTEM}

Session topic: ${opts.topic ?? "free conversation"}.
Learner's target level: ${opts.level ?? "B1"}. Match your vocabulary to this level.${retry}`;
}

// --- Coach: o'zbekcha tushuntirish ---
const COACH_SYSTEM = `You are SpeakMate's Uzbek coach for an English learner who is struggling.
Write in Uzbek (Latin script), plain text, no markdown. Maximum 4 short sentences.

Rules:
- Start with one short reassuring sentence.
- Do NOT guess what the learner wanted to say. If their meaning is unclear, ask in Uzbek what they wanted to say, or offer two likely options related to the tutor's last question.
- Give one or two short English example sentences the learner can reuse, in quotes.
- Use simple, natural Uzbek. Never translate English phrases word for word.
- Open with a natural phrase such as "Xavotir olmang" or "Yaxshi, birga ko'ramiz". Never open with "Hech narsa emas".
- No blank lines, one paragraph only.
- Finish by asking the learner to say the idea again in English.`;

export function buildCoachPrompt(opts: {
  topic?: string | null;
  level?: string | null;
  notes?: string;
}) {
  const notes = opts.notes
    ? `

Reference notes from our grammar knowledge base. Use a note only if it is clearly relevant to the learner's difficulty. Never mention the notes or that you looked anything up. If none is relevant, ignore them all. Keep the 4-sentence limit.
${opts.notes}`
    : "";

  return `${COACH_SYSTEM}

Session topic: ${opts.topic ?? "free conversation"}.
Learner's target level: ${opts.level ?? "B1"}. Keep English examples at this level.${notes}`;
}

// --- Claude chaqiruvi (ikkala rol uchun umumiy) ---
export async function streamTutorReply(
  history: ChatTurn[],
  system: string,
  onDelta: (text: string) => void,
): Promise<string> {
  let full = "";
  const stream = anthropic.messages.stream({
    model: MODEL,
    max_tokens: 300,
    thinking: { type: "disabled" },
    system,
    messages: history,
  });
  stream.on("text", (t) => {
    full += t;
    onDelta(t);
  });
  await stream.finalMessage();
  return full;
}
