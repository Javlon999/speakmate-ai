import { PgBoss, type JobWithMetadata } from "pg-boss";
import { config } from "../config.js";
import type { ServerMessage } from "../protocol.js";
import { scoreSession } from "../scoring/score-session.js";
import { ensureFeedback } from "../scoring/feedback.js";

const QUEUE = "score-session";

type ScoreJob = { sessionId: string };
type Notify = (msg: ServerMessage) => void;
type Log = { info: (...a: any[]) => void; error: (...a: any[]) => void };

// sessionId -> brauzerga xabar yuboruvchi funksiya (socket ochiq bo'lsagina foydali)
const notifiers = new Map<string, Notify>();
let boss: PgBoss | null = null;

export function registerNotifier(sessionId: string, notify: Notify): void {
  notifiers.set(sessionId, notify);
}
export function unregisterNotifier(sessionId: string): void {
  notifiers.delete(sessionId);
}

// Bir urinish: ball, keyin feedback. Ikkalasi ham qayta chaqirilsa zarar qilmaydi
// (scoreSession saqlangan dalildan, ensureFeedback saqlangan matndan foydalanadi).
async function runScoring(sessionId: string, isLastAttempt: boolean, log: Log): Promise<void> {
  const notify = notifiers.get(sessionId);
  let scored = false;
  try {
    const r = await scoreSession(sessionId);
    log.info({ sessionId, ...r }, "session scored");
    notify?.({ type: "score.ready", sessionId, fluency: r.fluency, grammar: r.grammar, vocabulary: r.vocabulary });
    scored = true;

    const t0 = Date.now();
    const feedback = await ensureFeedback(sessionId);
    log.info({ sessionId, ms: Date.now() - t0 }, "feedback ready");
    notify?.({ type: "feedback.ready", sessionId, feedback });
    notifiers.delete(sessionId);
  } catch (err) {
    log.error(err, "scoring attempt failed");
    if (isLastAttempt) {
      // oxirgi urinish ham yiqildi: brauzerni kutdirmaymiz
      notify?.(scored ? { type: "feedback.ready", sessionId, feedback: null } : { type: "score.failed", sessionId });
      notifiers.delete(sessionId);
    }
    throw err; // navbat qayta urinishi uchun
  }
}

export async function startScoringQueue(log: Log): Promise<void> {
  // pg-boss uchun to'g'ridan-to'g'ri (pooler'siz) ulanish yaxshiroq: PGBOSS_DATABASE_URL bilan beriladi
  const url = process.env.PGBOSS_DATABASE_URL ?? config.DATABASE_URL;
  if (!url) {
    log.error(new Error("DATABASE_URL yo'q"), "navbat ishga tushmadi: baholash to'g'ridan-to'g'ri ishlaydi");
    return;
  }
  try {
    const b = new PgBoss(url);
    b.on("error", (err: unknown) => log.error(err, "pg-boss error"));
    await b.start();

    // Sozlama navbat yaratilganda saqlanadi: mavjud bo'lsa ham yangilab turamiz
    const queueOptions = { retryLimit: 3, retryDelay: 5, retryBackoff: true, expireInSeconds: 120 };
    if (await b.getQueue(QUEUE)) await b.updateQueue(QUEUE, queueOptions);
    else await b.createQueue(QUEUE, queueOptions);

    await b.work(QUEUE, { includeMetadata: true, pollingIntervalSeconds: 2 }, async (jobs: JobWithMetadata<ScoreJob>[]) => {
      const job = jobs[0];
      if (!job) return;
      await runScoring(job.data.sessionId, job.retryCount >= job.retryLimit, log);
    });

    boss = b;
    log.info({ queue: QUEUE }, "scoring queue started");
  } catch (err) {
    log.error(err, "navbat ishga tushmadi: baholash to'g'ridan-to'g'ri ishlaydi");
  }
}

// Navbat ishlamasa, avvalgidek bevosita (qayta urinishsiz) bajariladi
export async function enqueueScoring(sessionId: string, log: Log): Promise<void> {
  if (boss) {
    try {
      await boss.send(QUEUE, { sessionId } satisfies ScoreJob);
      return;
    } catch (err) {
      log.error(err, "navbatga qo'yib bo'lmadi: to'g'ridan-to'g'ri bajariladi");
    }
  }
  void runScoring(sessionId, true, log).catch(() => {});
}

export async function stopScoringQueue(): Promise<void> {
  await boss?.stop({ graceful: true });
}
