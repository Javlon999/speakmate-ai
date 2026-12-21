# DECISIONS

## P-1 (2026-12-21)

Lesson: docs and env drifted from code. Unused env keys (QDRANT_URL, REDIS_URL, ANTHROPIC_MODEL) and a missing compose file (db:up/db:down) went unnoticed. Check every documented key and script against a reader in code.

- Assumption: this file is at docs/DECISIONS.md; no earlier location was stated anywhere.
- MODEL_QUALITY default changed from `claude-sonnet-5` to `claude-sonnet-5-5`, the id in the old .env.example and consistent with `claude-haiku-5-5`. Unverified offline; confirm with a models listing before relying on it. It is used in a paid call path (`src/scoring/feedback.ts`).
- PGBOSS_DATABASE_URL is declared in config.ts but still read through `process.env` in `scoring-queue.ts`. Not rewired: logic changes are out of scope for P-1.
- db:up/db:down removed; no compose file exists and the database is hosted.
- Gate log: "no eval regression vs baseline v1" is NOT EVIDENCED (no baseline; P-2 not run). README clean-clone run-through: manual check not executed.
