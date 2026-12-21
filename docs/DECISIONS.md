# DECISIONS

## P-1 (2026-12-21)

Lesson: docs and env drifted from code. Unused env keys (QDRANT_URL, REDIS_URL, ANTHROPIC_MODEL) and a missing compose file (db:up/db:down) went unnoticed. Check every documented key and script against a reader in code.

- Assumption: this file is at docs/DECISIONS.md; no earlier location was stated anywhere.
- MODEL_QUALITY default changed from `claude-sonnet-5` to `claude-sonnet-5-5`, the id in the old .env.example and consistent with `claude-haiku-5-5`. Unverified offline; confirm with a models listing before relying on it. It is used in a paid call path (`src/scoring/feedback.ts`).
- PGBOSS_DATABASE_URL is declared in config.ts but still read through `process.env` in `scoring-queue.ts`. Not rewired: logic changes are out of scope for P-1.
- db:up/db:down removed; no compose file exists and the database is hosted.
- Gate log: "no eval regression vs baseline v1" is NOT EVIDENCED (no baseline; P-2 not run). README clean-clone run-through: manual check not executed.

## P-3 (2026-12-21)

Lesson: config threw on import when keys were missing, which blocked any test. Validate secrets where they are used, not at import.

- vitest 5.1.2 pinned exactly (engines: node ^22.12 || ^24 || >=26; works with TypeScript 7 here). Tests live next to code in `src/*.test.ts` and are typechecked by tsc; `src/scripts` is excluded from collection.
- ANTHROPIC_API_KEY is optional in the schema. `requireConfig(key)` throws "<KEY> .env da yo'q" on use.
- `pool` and `anthropic` keep their names and types but are lazy Proxy wrappers (`src/lib/lazy.ts`) that build the real object on first property access. All importers stay untouched. Rejected: lazy getter functions (would edit every importer). Cost: indirection; `instanceof` is not preserved (no importer uses it, checked by grep).
- Effect: a server started without DATABASE_URL or ANTHROPIC_API_KEY now fails at first use, not at boot. `migrate.ts` and `db-check.ts` still guard `config.DATABASE_URL` themselves.
- Ported rubric, rules (14/14 pass against current code) and protocol checks into unit tests.
- Gate log: "no eval regression vs baseline v1" is NOT EVIDENCED (P-2 not run).
