# ROADMAP

Each claim is tagged `verified in code` (checked against files in this repo) or `unverified` (not checked, or not checkable offline).

## Done

- Text chat MVP: WebSocket server, streaming, sessions in Postgres (`src/index.ts`, `src/protocol.ts`, `src/db/schema.sql`) - verified in code
- React web UI in `web/` - verified in code (directory exists; not run)
- Agent workflow and struggle detection (`src/agent/`) - verified in code
- RAG over knowledge chunks (`src/rag/`) - verified in code; retrieval quality numbers unverified
- Scoring: evidence, rubric, feedback, pipeline (`src/scoring/`) and pg-boss queue (`src/queue/scoring-queue.ts`) - verified in code; score quality unverified
- History routes (`src/routes/history.ts`) - verified in code
- Speech adapters with mocks (`src/adapters/`) - verified in code; real voice not wired (unverified)

## Planned

- Foundation (P-1, P-2, P-3): `docs/plans/faza-0-poydevor.md` - verified in code (file exists)
- Phase 5, progress and UI: `docs/plans/faza-5.md` - verified in code (file exists)
- Phase 6, voice: `docs/plans/faza-6.md` - verified in code (file exists)
- Phase 7, auth, deploy, pilot: `docs/plans/faza-7.md` - verified in code (file exists)

Ticket status is tracked in `docs/README.md`. No dates or history beyond what those files state are claimed here.
