# PROJECT STATE

Each claim is tagged `verified in code` or `unverified`.

## Stack
- Node >=22, TypeScript, ESM (`package.json` engines) - verified in code
- Fastify with WebSocket, LangGraph.js, pg, pg-boss, zod, Anthropic SDK - verified in code (dependencies)
- Postgres with pgvector, hosted; no compose file in the repo - verified in code
- OpenAI embeddings (text-embedding-3-small, 1024 dimensions per README) - unverified in this run

## Configuration (`src/config.ts`)
- Keys: ANTHROPIC_API_KEY, MODEL_FAST, MODEL_QUALITY, OPENAI_API_KEY, PORT, DATABASE_URL, PGBOSS_DATABASE_URL - verified in code
- PGBOSS_DATABASE_URL is declared in the schema but `scoring-queue.ts` reads it from `process.env` directly - verified in code
- MODEL_QUALITY default `claude-sonnet-5-5`: unverified offline; confirm with a models listing before relying on it

## Source layout
`src/agent`, `src/llm`, `src/rag`, `src/scoring`, `src/queue`, `src/routes`, `src/adapters`, `src/db`, `src/eval`, `src/scripts`, `web/` - verified in code

## Evals
- README counts (struggle 36/38, retrieval top-1 33/48, top-3 41/48): unverified, not re-run
- No baseline v1 exists (P-2 not run): no regression claim is made

## Tests
- No unit test runner at the time of P-1; P-3 adds vitest - verified in code (package.json)
