import { pool } from "../db/pool.js";
import { retrieveChunks } from "../rag/retrieve.js";
import { detectStruggle } from "./detect.js";
import {
    buildSystemPrompt,
    buildCoachPrompt,
    streamTutorReply,
    type ChatTurn,
} from "../llm/tutor.js";

import type { AgentState } from "./graph.js";

// onDelta: Claude javobining har bo'lagi kelganda nima qilish (brauzerga yuborish)
export function createNodes(onDelta: (text: string) => void) {
    return {
        // 1) xabarni yozadi, tarix va sessiya ma'lumotini o'qiydi
        async loadContext(state: AgentState) {
            await pool.query(
                "insert into messages (session_id, role, lang, content) values ($1, 'user', 'en', $2)",
                [state.sessionId, state.userText],
            );

            const historyRes = await pool.query(
                "select role, content, lang from messages where session_id = $1 order by created_at",
                [state.sessionId],
            );
            const rows = historyRes.rows as (ChatTurn & { lang: string })[];
            const lastAgent = [...rows].reverse().find((r) => r.role === "assistant");
            const afterCoach = lastAgent?.lang === "uz";
            const history: ChatTurn[] = rows.map((r) => ({
                role: r.role,
                content: r.content,
            }));
            if (history[0]?.role === "assistant") {
                history.unshift({ role: "user", content: "(session started)" });
            }

            const infoRes = await pool.query(
                `select s.topic, u.target_level
         from sessions s
         join users u on u.id = s.user_id
         where s.id = $1`,
                [state.sessionId],
            );
            const info = infoRes.rows[0];

            return {
                history,
                topic: info?.topic ?? null,
                level: info?.target_level ?? null,
                afterCoach,
            };
        },

        // 2) hozircha har doim "qiynalmayapti" (2-kunda haqiqiy detector)
        async detect(state: AgentState) {
            const t0 = Date.now();
            const lastAgent = [...state.history].reverse().find((m) => m.role === "assistant");
            const d = await detectStruggle(lastAgent?.content ?? "", state.userText);
            console.log("detect:", d.verdict, "→", d.struggling, `(${d.reason})`, `${Date.now() - t0}ms`);
            return { struggling: d.struggling, verdict: d.verdict, signals: d.signals };
        },

        async retrieve(state: AgentState) {
            const t0 = Date.now();
            const lastAgent = [...state.history].reverse().find((m) => m.role === "assistant");
            const query = `${lastAgent?.content ?? ""} ${state.userText}`.trim();
            try {
                const chunks = await retrieveChunks(query, 3);
                console.log(
                    "retrieve:",
                    chunks.map((c) => `${c.slug} (${c.sim.toFixed(2)})`).join(", "),
                    `${Date.now() - t0}ms`
                );
                const notes = chunks.map((c, i) => `${i + 1}. ${c.title}\n${c.content}`).join("\n\n");
                return { notes };
            } catch (err) {
                console.error("retrieve error:", err);
                return { notes: "" };
            }
        },
        // 3) prompt yasaydi, Claude'dan javob oladi (bo'lak-bo'lak yuboradi)
        async tutor(state: AgentState) {
            const system = buildSystemPrompt({
                topic: state.topic,
                level: state.level,
                afterCoach: state.afterCoach,
            });
            const reply = await streamTutorReply(state.history, system, onDelta);
            return { reply, lang: "en" };
        },

        async coach(state: AgentState) {
            const system = buildCoachPrompt({ topic: state.topic, level: state.level, notes: state.notes });
            const reply = await streamTutorReply(state.history, system, onDelta);
            return { reply, lang: "uz" };
        },

        // 4) agent javobini bazaga yozadi
        async persist(state: AgentState) {
            await pool.query(
                "insert into messages (session_id, role, lang, content) values ($1, 'assistant', $2, $3)",
                [state.sessionId, state.lang, state.reply],
            );
            return {};
        },
    };
}
