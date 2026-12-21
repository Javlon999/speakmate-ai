import { pool } from "../db/pool.js";
import { buildEvidence } from "./pipeline.js";
import { SessionEvidence } from "./evidence.js";
import { grammarScore, vocabularyScore, fluencyScore, RUBRIC_VERSION } from "./rubric.js";
import type { Evidence, SessionTurn } from "./extract.js";

export type ScoreResult = {
  fluency: number | null;
  grammar: number | null;
  vocabulary: number | null;
  usedStoredEvidence: boolean;
  ms: number;
};

export async function scoreSession(sessionId: string, opts: { force?: boolean } = {}): Promise<ScoreResult> {
  const t0 = Date.now();
  let evidence: Evidence | null = null;

  if (!opts.force) {
    const stored = await pool.query("select evidence from scores where session_id = $1", [sessionId]);
    if (stored.rows[0]) evidence = SessionEvidence.parse(stored.rows[0].evidence);
  }
  const usedStoredEvidence = evidence !== null;

  if (!evidence) {
    const res = await pool.query(
      "select role, content from messages where session_id = $1 order by created_at",
      [sessionId],
    );
    evidence = await buildEvidence(res.rows as SessionTurn[]);
  }

  const scores = {
    fluency: fluencyScore(evidence),
    grammar: grammarScore(evidence),
    vocabulary: vocabularyScore(evidence),
  };
  // Dalil yangilansa, eski feedback ham eskirgan: uni tozalaymiz
  await pool.query(
    `insert into scores (session_id, fluency, grammar, vocabulary, evidence, rubric_version)
     values ($1, $2, $3, $4, $5::jsonb, $6)
     on conflict (session_id) do update
       set fluency = excluded.fluency, grammar = excluded.grammar, vocabulary = excluded.vocabulary,
           evidence = excluded.evidence, rubric_version = excluded.rubric_version,
           feedback_uz = case when $7::boolean then scores.feedback_uz else null end`,
    [sessionId, scores.fluency, scores.grammar, scores.vocabulary, JSON.stringify(evidence), RUBRIC_VERSION, usedStoredEvidence],
  );
  return { ...scores, usedStoredEvidence, ms: Date.now() - t0 };
}
