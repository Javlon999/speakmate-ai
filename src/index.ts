import Fastify from "fastify";
import { z } from "zod";
import { createNodes } from "./agent/nodes.js";
import { buildGraph } from "./agent/graph.js";
import websocket from "@fastify/websocket";
import { config } from "./config.js";
import { ClientMessage, type ServerMessage } from "./protocol.js";
import { pool } from "./db/pool.js";
import {
  startScoringQueue,
  stopScoringQueue,
  enqueueScoring,
  registerNotifier,
  unregisterNotifier,
} from "./queue/scoring-queue.js";
import {
  streamTutorReply,
  buildSystemPrompt,
  type ChatTurn,
} from "./llm/tutor.js";
import { registerHistoryRoutes } from "./routes/history.js";

const app = Fastify({ logger: true });
await app.register(websocket);
registerHistoryRoutes(app);
app.get("/health", async () => ({ ok: true, model: config.MODEL_FAST }));

const UuidParam = z.string().uuid();

app.get("/sessions/:id/score", async (req, reply) => {
  const id = UuidParam.safeParse((req.params as { id: string }).id);
  if (!id.success) return reply.code(400).send({ error: "id noto'g'ri" });

  const s = await pool.query("select status from sessions where id = $1", [id.data]);
  if (s.rows.length === 0) return reply.code(404).send({ error: "sessiya topilmadi" });
  if (s.rows[0].status !== "finished") return reply.code(409).send({ error: "sessiya hali tugamagan" });

  const r = await pool.query(
    "select fluency, grammar, vocabulary, feedback_uz, rubric_version, created_at from scores where session_id = $1",
    [id.data],
  );
  if (r.rows.length === 0) return reply.code(202).send({ status: "pending" });
  return { status: "ready", ...r.rows[0] };
});

app.get("/ws", { websocket: true }, (socket) => {
  const send = (msg: ServerMessage) => {
    if (socket.readyState === 1) socket.send(JSON.stringify(msg)); // 1 = OPEN
  };

  // Bu socket kutayotgan sessiyalar: socket yopilsa, natijani yuborishni to'xtatamiz
  // (ball baribir bazaga yoziladi va GET /sessions/:id/score orqali olinadi)
  const waiting = new Set<string>();
  socket.on("close", () => {
    for (const id of waiting) unregisterNotifier(id);
  });

  socket.on("message", async (raw: { toString: () => string }) => {
    let data: unknown;
    try {
      data = JSON.parse(raw.toString());
    } catch {
      return send({ type: "error", message: "JSON error" });
    }
    const parsed = ClientMessage.safeParse(data);

    if (!parsed.success) {
      return send({
        type: "error",
        message: parsed.error.issues[0]?.message ?? "Message is not correct",
      });
    }
    const msg = parsed.data;
    if (msg.type === "session.start") {
      try {
        // 1) birinchi foydalanuvchining id sini olish
        const userRes = await pool.query("select id from users limit 1");
        const userId = userRes.rows[0].id;
        // 2) sessiyani bazaga yozish
        const sessionRes = await pool.query(
          "insert into sessions (user_id, topic) values ($1, $2) returning id",
          [userId, msg.topic ?? null],
        );
        const sessionId = sessionRes.rows[0].id;
        // 3) id ni brauzerga yuborish
        send({ type: "session.started", sessionId });

        const info = { topic: msg.topic ?? null, level: "B1" }; // vaqtincha
        const system = buildSystemPrompt({
          topic: info.topic,
          level: info.level,
        });
        const opener: ChatTurn[] = [
          {
            role: "user",
            content: `Start the conversation: greet the learner briefly and ask one question about "${info.topic ?? "their day"}".`,
          },
        ];
        const reply = await streamTutorReply(opener, system, (t) =>
          send({ type: "text.delta", text: t }),
        );
        send({ type: "text.done", text: reply });
        await pool.query(
          "insert into messages (session_id, role, lang, content) values ($1, 'assistant', 'en', $2)",
          [sessionId, reply],
        );
      } catch (err) {
        app.log.error(err);
        send({ type: "error", message: "Sessiyani yaratib bo'lmadi" });
      }
    } else if (msg.type === "text") {
      try {
        const nodes = createNodes((t) => send({ type: "text.delta", text: t }));
        const graph = buildGraph(nodes);
        const t0 = Date.now();
        const result = await graph.invoke({
          sessionId: msg.sessionId,
          userText: msg.text,
        });
        console.log(`graph total: ${Date.now() - t0}ms`);
        send({ type: "text.done", text: result.reply });
      } catch (err) {
        app.log.error(err);
        send({ type: "error", message: "Javob olib bo'lmadi" });
      }
    } else if (msg.type === "session.end") {
      try {
        const res = await pool.query(
          `update sessions
                     set status = 'finished', ended_at = now()
                     where id = $1 and status = 'active'
                     returning id`,
          [msg.sessionId],
        );

        if (res.rows.length === 0) {
          return send({
            type: "error",
            message: "Sessiya topilmadi yoki allaqachon tugagan",
          });
        }
        send({ type: "session.ended", sessionId: msg.sessionId });

        // Baholash navbatga qo'yiladi (pg-boss): server o'chsa ham yo'qolmaydi, xato bo'lsa qayta uriniladi.
        // Natija shu socketga yuboriladi (ochiq bo'lsa), aks holda faqat bazaga yoziladi.
        waiting.add(msg.sessionId);
        registerNotifier(msg.sessionId, send);
        void enqueueScoring(msg.sessionId, app.log);
      } catch (err) {
        app.log.error(err);
        send({ type: "error", message: "Sessiyani tugatib bo'lmadi" });
      }
    } else {
      return send({ type: "error", message: "JSON error" });
    }
  });
});

await startScoringQueue(app.log);
app.addHook("onClose", async () => {
  await stopScoringQueue();
});
for (const signal of ["SIGINT", "SIGTERM"] as const) {
  process.on(signal, () => {
    void app.close().then(() => process.exit(0));
  });
}

await app.listen({ port: config.PORT, host: "0.0.0.0" });
