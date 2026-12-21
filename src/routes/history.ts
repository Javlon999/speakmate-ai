import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { pool } from "../db/pool.js";

const UuidParam = z.string().uuid();
const LimitParam = z.coerce.number().int().min(1).max(100).default(20);

export function registerHistoryRoutes(app: FastifyInstance) {
  // Foydalanuvchilar ro'yxati (oddiy tanlash uchun; login yo'q)
  app.get("/users", async () => {
    const r = await pool.query("select id, name, target_level from users order by created_at");
    return { users: r.rows };
  });

  // Tugagan sessiyalar tarixi: eng yangisi birinchi, ballar bilan
  app.get("/users/:id/sessions", async (req, reply) => {
    const id = UuidParam.safeParse((req.params as { id: string }).id);
    if (!id.success) return reply.code(400).send({ error: "id noto'g'ri" });
    const limit = LimitParam.safeParse((req.query as { limit?: string }).limit);
    if (!limit.success) return reply.code(400).send({ error: "limit 1 dan 100 gacha bo'lsin" });

    const u = await pool.query("select id from users where id = $1", [id.data]);
    if (u.rows.length === 0) return reply.code(404).send({ error: "foydalanuvchi topilmadi" });

    const r = await pool.query(
      `select s.id, s.topic, s.started_at, s.ended_at,
              sc.fluency, sc.grammar, sc.vocabulary,
              (sc.session_id is not null) as scored,
              (sc.feedback_uz is not null) as has_feedback,
              (select count(*)::int from messages m where m.session_id = s.id and m.role = 'user') as answers
       from sessions s
       left join scores sc on sc.session_id = s.id
       where s.user_id = $1 and s.status = 'finished'
       order by s.started_at desc
       limit $2`,
      [id.data, limit.data],
    );
    return { sessions: r.rows };
  });
}
