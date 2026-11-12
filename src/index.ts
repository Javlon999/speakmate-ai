import Fastify from "fastify";
import { createNodes } from "./agent/nodes.js";
import { buildGraph } from "./agent/graph.js";
import websocket from "@fastify/websocket";
import { config } from "./config.js";
import { ClientMessage, type ServerMessage } from "./protocol.js";
import { pool } from "./db/pool.js";
import {
  streamTutorReply,
  buildSystemPrompt,
  type ChatTurn,
} from "./llm/tutor.js";

const app = Fastify({ logger: true });
await app.register(websocket);

app.get("/health", async () => ({ ok: true, model: config.MODEL_FAST }));
app.get("/ws", { websocket: true }, (socket) => {
  const send = (msg: ServerMessage) => socket.send(JSON.stringify(msg));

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
      } catch (err) {
        app.log.error(err);
        send({ type: "error", message: "Sessiyani tugatib bo'lmadi" });
      }
    } else {
      return send({ type: "error", message: "JSON error" });
    }
  });
});

await app.listen({ port: config.PORT, host: "0.0.0.0" });
