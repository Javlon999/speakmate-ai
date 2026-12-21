# Technical Research

**Task**: config env docs vitest rubric rules protocol (tickets P-1 and P-3)
**Generated**: 2026-12-21
**Research path**: filesystem

---

## 1. Original Context

Factory light run covering two tickets: docs/tickets/P-1-hujjat-va-config.md and docs/tickets/P-3-test-asosi.md. Treat each ticket's acceptance criteria as definition of done. One plan with a clearly separated section per ticket (approve/reject each at plan gate). Separate commits per ticket. When a ticket passes review and QA, mark it done in its md file and in docs/README.md. Do not run paid evals or read .env (do not open .env at all).

Summary of tickets (full text in the files):
P-1: Restore ROADMAP.md and PROJECT_STATE.md from the code (neither exists); align README (status, layout, Node >=22, eval counts, scripts), .env.example (add MODEL_FAST, MODEL_QUALITY, PGBOSS_DATABASE_URL; remove ANTHROPIC_MODEL, QDRANT_URL, REDIS_URL) and config.ts; add a compose file for db:up/db:down or remove those scripts; verify the MODEL_QUALITY default id; clean scratch and .bak files (fix-jsonl.mjs, show-real.mjs, apply-grammar-labels.mjs, *.bak, *.bak2). Out of scope: code logic. Tests: README run-through on a clean clone; no unused variable in config.ts (unit or typecheck). Acceptance includes DECISIONS.md short lesson.
P-3: Install vitest and `npm test`; make config require ANTHROPIC_API_KEY and DATABASE_URL only when needed (today at import time, and src/db/pool.ts throws at import without DATABASE_URL); first unit tests for rubric, rules and protocol (port logic of rubric:check and rules:check scripts); config imports without keys. Out of scope: route/WebSocket integration tests. Depends on P-2 (baseline v1, NOT in this run: flag the dependency and its effect on the 'no eval regression vs baseline v1' acceptance line).

Note overlap risk: both tickets touch config.ts and package.json/.env.example. Report that and any conflicts, and whether docs/DECISIONS.md exists.

---

## 2. Codebase Findings

### Existing Implementations

Project: Node ESM TypeScript (`"type":"module"`, NodeNext, strict, `rootDir: src`, `include: ["src"]`), tsx runner, zod 4, pg, pg-boss, Fastify. Node installed: v24.22.1; `package.json` engines already `>=22`.

**Purpose: environment config read in one place**
- `src/config.ts:3-13` — zod schema parsed from `process.env` at import. `ANTHROPIC_API_KEY` is `min(1)` required (import throws without it). `MODEL_FAST` default `claude-haiku-5-5`, `MODEL_QUALITY` default `claude-sonnet-5`, `OPENAI_API_KEY`, `PORT`, `DATABASE_URL` (url, optional), `QDRANT_URL`, `REDIS_URL` (optional).
- Consumers of `config`: `src/llm/client.ts:4-5` (ANTHROPIC_API_KEY, MODEL_FAST, built at import: `new Anthropic(...)`), `src/adapters/embed.ts:9,14` (OPENAI_API_KEY, runtime check), `src/scoring/feedback.ts:104` (MODEL_QUALITY), `src/index.ts:26,169` (MODEL_FAST, PORT), `src/queue/scoring-queue.ts:52-53` (`process.env.PGBOSS_DATABASE_URL ?? config.DATABASE_URL`, read outside config), `src/scripts/db-check.ts:4-8`, `src/scripts/migrate.ts:5-7` (own DATABASE_URL guard + own Pool), `src/db/pool.ts:2-6`.
- `QDRANT_URL` and `REDIS_URL`: read nowhere outside their declaration (config.ts:10-11) and `.env.example`. `PGBOSS_DATABASE_URL`: read only via raw `process.env`, not in config schema.

**Purpose: database pool**
- `src/db/pool.ts:4-6` — throws at import if `DATABASE_URL` missing; exports `pool`. Importers (all load it at import): `src/agent/nodes.ts:1`, `src/index.ts:8`, `src/rag/retrieve.ts:1`, `src/routes/history.ts:3`, `src/scoring/feedback.ts:4`, `src/scoring/score-session.ts:1`, scripts `chunk-count, eval-retrieval, export-sessions, ingest, rank-check, retrieve-check, score-session`.

**Purpose: unit-testable logic and its current checks**
- `src/scoring/rubric.ts` — exports `RUBRIC_VERSION, WEIGHTS, FLUENCY_RULES, fluencyScore, grammarScore, vocabularyScore`; imports only `zod` (type) and `./evidence.js` (zod only). No config/db dependency.
- `src/agent/rules.ts:37` `detectByRules(text)` -> `{verdict: "struggling"|"ok"|"unsure", signals}`; no imports.
- `src/protocol.ts:3,24` `ClientMessage`, `ServerMessage` zod discriminated unions; imports only zod.
- `src/scripts/rubric-check.ts` (71 lines) — ~10 groups of `node:assert` cases (75 for 6 clean/3 minor/1 broken, null on empty, vocabulary-only errors, "other" ignored, auxiliary=50, fluency thresholds 3 fillers->50 and Uzbek->50, fully-Uzbek exclusions). Exits via assert throw; prints "rubric-check: hammasi o'tdi".
- `src/scripts/rules-check.ts` (28 lines) — 14 cases (ids s01-s19, gaps) with expected verdicts; **only prints OK/FAIL and a count, never asserts or sets exit code**. Porting needs an expectation per case; the file does not say if all 14 currently pass.
- `src/scripts/protocol-check.ts` (30 lines) — 4 `safeParse` cases (valid text msg, empty text, bad sessionId `"123"`, unknown type `video`); **only console.log, no asserts**. Not mentioned in P-3 text beyond "protocol sxemalari"; ServerMessage has no existing check.
- No test files, no vitest config, no `test` script exist (package.json scripts listed; devDeps only `@types/node, @types/pg, tsx, typescript`).

**Purpose: local DB for `db:up`/`db:down`**
- `package.json` scripts `db:up: docker compose up -d`, `db:down: docker compose down`. No `docker-compose*`/`compose*` file at repo root (searched). README tells users to use a Neon project; docs/README.md decision: current Neon stays through Phases 5-6, Supabase at F7-2.

**Purpose: project status docs**
- `ROADMAP.md`, `PROJECT_STATE.md`, `DECISIONS.md`, `docs/DECISIONS.md`: none exist (searched root and docs/). Closest: `docs/README.md` (rules, decision table at :68-87, backlog) and `docs/plans/*.md`, which are plans not state. `.ai-run/guides/` absent.

**Scratch / backup files (all git-tracked, none referenced by package.json, src, README or docs except the docs/README.md:74 decision)**
- Root: `apply-grammar-labels.mjs`, `fix-jsonl.mjs`, `show-real.mjs`.
- `src/eval/scoring-sessions.jsonl.bak`, `src/eval/scoring.jsonl.bak2`. The live `scoring.jsonl`, `scoring-sessions.jsonl` stay (used by eval scripts).

**README.md (root) facts vs code**
- Says "Node.js 20+" (engines says >=22); status table has scoring "in progress (evidence schema written)" while `src/scoring/` contains rubric, extract, pipeline, feedback, score-session, practise-map and `src/queue/scoring-queue.ts` exists; layout lists `src/scoring/ "evidence schema"` only, no `src/queue`, `src/routes`, `src/adapters`, `src/db`; "Useful scripts" lists 3 of ~22 scripts; eval counts stated (36/38 struggle, Top-1 33/48, Top-3 41/48) are unverified: docs/plans/faza-0 says "eval raqamlari tasdiqlanmagan" and verifying them needs paid evals (excluded this run); the stack line says Haiku for tutor but `MODEL_QUALITY` is used for feedback (feedback.ts:104). The readme has no .md heading markers (plain text rendering).
- `.env.example` (read; this is the example file, not `.env`): `ANTHROPIC_API_KEY, ANTHROPIC_MODEL, PORT, DATABASE_URL, OPENAI_API_KEY, QDRANT_URL, REDIS_URL`. `ANTHROPIC_MODEL` is read nowhere. Missing: `MODEL_FAST, MODEL_QUALITY, PGBOSS_DATABASE_URL`.
- `.gitignore` ignores `.env`, `.env.*`, keeps `!.env.example`.

### Decisions Already in the Code
- Config is a single eager zod parse at import (`config.ts:13`); every consumer imports the `config` singleton. Convention: Uzbek error messages ("... .env da yo'q").
- Fail-fast on missing DB: duplicated guard in `pool.ts:4`, `migrate.ts:5`, `db-check.ts:4`; none recorded as ADR.
- `PGBOSS_DATABASE_URL` read with raw `process.env` and commented reason "pooler'siz to'g'ridan-to'g'ri ulanish" (`scoring-queue.ts:52`): the one recorded rationale found.
- Scripts that need secrets load them via `tsx --env-file=.env` in package.json; `protocol:check`, `rules:check`, `rubric:check`, `adapters:check`, `eval:label` have no `--env-file`, i.e. they already run without `.env` (rubric/rules/protocol import no config).
- Model id defaults: `MODEL_FAST=claude-haiku-5-5`, `MODEL_QUALITY=claude-sonnet-5`; `.env.example` previously named `claude-sonnet-5-5` (the ANTHROPIC_MODEL line). Reason for difference: none found. The id cannot be verified offline here (outside repo; would need an Anthropic models listing). The environment's own model naming suggests `claude-sonnet-5-5` is a valid id form; `claude-sonnet-5` unverified.
- docs/README.md:40-48 working rules: tests first (red then green), baseline v1 compared on every change, ticket-done checklist (Status done, `Tugadi:` date+hash, `[x]`, plan table, DECISIONS.md lesson).
- docs/README.md:72-86: decision to delete scratch/.bak files, Qdrant, Redis (P-1) and to restore ROADMAP/PROJECT_STATE from code (already recorded).

### Task Statements Checked Against the Code
- "ROADMAP.md and PROJECT_STATE.md don't exist": holds (searched root, docs/).
- "config requires ANTHROPIC_API_KEY at import": holds (`config.ts:4`, `.min(1)`).
- "src/db/pool.ts throws at import without DATABASE_URL": holds (`pool.ts:4`).
- "config.ts needs adapting for MODEL_FAST, MODEL_QUALITY": already present in config.ts:5-6; the gap is `.env.example`/README only. PGBOSS_DATABASE_URL is missing from config.ts (raw env at `scoring-queue.ts:53`).
- "remove QDRANT_URL, REDIS_URL": holds as unused (no readers); also `ANTHROPIC_MODEL` appears only in `.env.example`.
- "Node >=22": engines already says >=22; README says 20+ (stale doc).
- "port logic of rubric:check and rules:check": rubric-check holds (assert-based). rules-check has no assertions; its `expected` values are the only oracle, and pass state is unverified (running it is offline and free, no LLM/DB).
- "unit tests run without LLM and DB": rubric.ts, rules.ts, protocol.ts import nothing needing keys; only `config.ts` needs the guards changed for the "config imports without keys" test.
- "README run-through on a clean clone / server and web start": unverified in this run (needs real keys/DB; `.env` must not be opened).
- "no eval regression vs baseline v1": keeps a dependency in place on P-2: `docs/tickets/P-2-baseline-v1.md` is todo and no baseline file exists in the repo. Eval runs are paid and forbidden here. Neither ticket's described change touches prompts, graph or scoring logic (P-1 docs/config only; P-3 config guard + tests), so the acceptance line is not measurable and its applicability is the plan gate's call.
- "P-3 depends on P-2": holds (ticket header `Bog'liq: P-2`); docs/README.md:61 says P-2 comes before any code change.

### Consumers of Changed Contracts
- `config` singleton shape (P-3 changes when keys are required; P-1 may drop `QDRANT_URL`/`REDIS_URL`/add `PGBOSS_DATABASE_URL`): consumers listed under Existing Implementations. Nothing reads `config.QDRANT_URL` or `config.REDIS_URL`. `llm/client.ts:4` constructs `new Anthropic({apiKey: config.ANTHROPIC_API_KEY})` at import, so an optional key type changes the type passed there (typecheck consumer, also `client.ts:5` `MODEL`). `feedback.ts` imports both `pool` and `config`. `db-check.ts:4` and `migrate.ts:5` check `config.DATABASE_URL` themselves (already treat it as optional).
- `pool` export (P-3 changes when it throws): 13+ importers listed above, all use `pool` as an eagerly-constructed `pg.Pool`; a lazy form changes the import contract for each.
- `package.json` scripts: P-1 may remove `db:up`/`db:down`; P-3 adds `test`. Nothing else references them (README does not mention db:up).
- Files to delete: no code references to the scratch scripts or `.bak` files found in src, package.json, README, docs.

### Architecture and Layers Affected
- Config layer (`src/config.ts`), DB access (`src/db/pool.ts`), tooling (`package.json`, `.env.example`, a new vitest config and a test directory), docs (`README.md`, `docs/`, new ROADMAP/PROJECT_STATE/DECISIONS), repo hygiene (root scratch, `src/eval/*.bak*`).
- Pure-logic modules under test: `src/scoring/rubric.ts`, `src/agent/rules.ts`, `src/protocol.ts`.

### Integration Points
- vitest vs `tsconfig` `rootDir: "src"`/`include: ["src"]`: tests placed outside `src` would not be typechecked and fail `rootDir` constraints if included; tests under `src` would be compiled into `dist` by `tsc` (outDir dist; `typecheck` is `--noEmit`).
- ESM imports use `.js` extension specifiers for `.ts` files (NodeNext); vitest resolves these natively.
- `--env-file=.env` is passed in package.json scripts; `npm test` has no such flag today.

### Patterns and Conventions
- Uzbek comments/messages; check scripts as `src/scripts/*-check.ts` run through tsx; ticket-done procedure at docs/README.md:30-36; commit style in history: short free-form messages.

---

## 3. Documentation Findings

### Guides and Architecture Docs
No guides found: `.ai-run/guides/` absent; conventions derived from code. `docs/README.md` (rules, status rules, decisions table), `docs/plans/faza-0-poydevor.md` (Definition of Done: `npm test` green, baseline v1 in DECISIONS.md), both tickets.

### Architectural Decisions
No ADR files. Recorded decisions are the table at docs/README.md:68-87 and the inline comment at `scoring-queue.ts:52`. DECISIONS.md does not exist (root or docs/), yet both tickets and docs/README.md:36 require writing a lesson into it, and faza-0 expects baseline v1 there. Location (root vs docs/) is not stated anywhere; creating it by the first ticket is implied.

### Derived Conventions
Ticket completion: `Status: done`, `Tugadi:` date + commit hash, `[x]` test boxes, plan table status, and docs/README.md "Umumiy holat" row (Poydevor stays todo until P-1, P-2, P-3 all done; with P-2 outside this run it cannot become done). Note the task asks to mark each ticket done in "its md file and docs/README.md"; docs/README.md only has a phase-level row, and the plan's own ticket table (faza-0-poydevor.md:50-52) is the per-ticket status location.

---

## 4. Testing Landscape

### Existing Coverage
No unit or integration tests. Script checks only: `rubric-check.ts` (assertions), `rules-check.ts` and `protocol-check.ts` (printouts without assertions), plus `adapters-check`, `detect-check`, `extract-check`, `feedback-check`, `embed-check`, `retrieve-check`, `db-check` (most need keys/DB).

### Testing Framework and Patterns
None installed. vitest to be introduced (decision in faza-0 spec). Mirror of existing patterns: helper builders `u/uz/f/clean/minor/broken` in rubric-check.ts, a `cases[]` table in rules-check.ts.

### Coverage Gaps
Everything. Notably no check for `ServerMessage`; `detectByRules` pass state unknown; for config, no test exists for the import-without-keys scenario and none for "unused variable in config.ts" (TS `noUnusedLocals` is not set in tsconfig, and unused schema keys are not detectable by tsc anyway; ticket says "unit or typecheck").

---

## 5. Configuration and Environment

### Environment Variables
Declared in config.ts: `ANTHROPIC_API_KEY, MODEL_FAST, MODEL_QUALITY, OPENAI_API_KEY, PORT, DATABASE_URL, QDRANT_URL, REDIS_URL`. Read outside config: `PGBOSS_DATABASE_URL` (`scoring-queue.ts:53`). In `.env.example` only: `ANTHROPIC_MODEL`. (`.env` was not opened.)

### Configuration Files
`.env.example`, `package.json`, `tsconfig.json`, `.gitignore`, `web/package.json` (scripts dev/build/lint/preview; separate lockfile and node_modules; no web env vars checked). No compose file, no vitest config, no CI config.

### Feature Flags and Deployment Concerns
None. Deployment (Vercel/Railway) planned in F7-8, not present.

---

## 6. Risk Indicators

- **Overlap P-1/P-3 on `src/config.ts`**: P-1 edits the schema (drop QDRANT_URL/REDIS_URL, add PGBOSS_DATABASE_URL, MODEL defaults); P-3 changes when ANTHROPIC_API_KEY/DATABASE_URL are required. Same lines 4, 9-11. Sequential commits P-1 then P-3 avoid textual conflict only if P-3 starts from P-1's result; P-3's "config imports without keys" test must be written against P-1's final schema.
- **Overlap on `package.json`**: P-1 may remove `db:up`/`db:down`; P-3 adds `test` script and vitest devDependency (also changes `package-lock.json`). Adjacent lines in `scripts`; low conflict risk if sequential.
- **Overlap on `.env.example`**: P-1 edits; P-3 might add nothing, but if P-3 documents "optional until needed" keys there it touches the same file. README is touched by both (P-3: "update README if needed" for `npm test`).
- **DECISIONS.md does not exist**: both tickets require a lesson in it; the first-committed ticket creates it and the second appends. Its location is undecided (root vs docs/) and the P-2 baseline entry is also destined for it.
- **P-2 dependency (P-3)**: baseline v1 absent and paid evals excluded, so P-3's "no eval regression vs baseline v1" line cannot be evidenced. Also P-3's header dependency is violated by this run's scope; docs/README.md:61 says P-2 precedes code changes. Poydevor DoD cannot be reached in this run.
- **P-1 eval counts in README** (36/38, 33/48, 41/48) cannot be verified without paid evals; ticket requires "eval sonlari" aligned. Risk of stating unverified numbers as verified (docs/README.md:44 rule: unverified is labeled).
- **MODEL_QUALITY default** `claude-sonnet-5` vs earlier `.env.example` `claude-sonnet-5-5`: cannot be verified offline; `feedback.ts:104` uses it in a paid call.
- **Speculative:** making `ANTHROPIC_API_KEY`/`DATABASE_URL` "required only when needed" touches 13+ `pool` importers and `llm/client.ts` eager construction; if done as lazy accessors it changes the contract for every importer, whereas P-1 says "code logic out of scope" (config/doc changes only). Different scope classification between tickets.
- **Speculative:** `rules-check` cases lack assertions; porting may surface cases that currently fail (README admits 2 known misses on the struggle eval, which is a different, LLM-backed dataset).
- **Speculative:** vitest vs `tsconfig` `rootDir`/`include` placement of tests; `typecheck` coverage of test files; vitest and TypeScript 7 / Node 24 compatibility unchecked.
- **Speculative:** root `README.md` lacks markdown syntax (headings, fences), possibly stripped; rewriting it is a whole-file change.
- Untracked `docs/superpowers/` is a run artifact directory and should not be committed with ticket commits; docs/ plan/ticket files are tracked, with a `secret-refusals.local.jsonl` and `state.local.json` in the run dir.
- The branch is `phase6`, not main; two ticket commits land on it.

---

## 7. Summary for Complexity Assessment

Two small, mostly mechanical tickets in a ~25-script TypeScript/ESM backend with no tests. P-1 touches docs and config files only: create ROADMAP.md, PROJECT_STATE.md and DECISIONS.md (none exist), rewrite stale README sections, trim `.env.example` and `config.ts` (QDRANT_URL/REDIS_URL are read nowhere), resolve `db:up`/`db:down` (no compose file exists), delete 3 root scratch scripts and 2 `.bak` files (tracked, unreferenced). P-3 adds vitest and tests for three pure-logic modules that already import no config or DB (`rubric.ts`, `rules.ts`, `protocol.ts`), and changes the import-time requirements of `config.ts` and `pool.ts`; the latter is the only part with a wide blast radius (13+ importers of `pool`, `llm/client.ts` eager client).

Test posture: zero existing tests; one of three check scripts carries real assertions (rubric), two only print (rules, protocol), so porting requires inventing assertions from expected values. Novelty is low; the config/pool guard is the single design decision.

Key risks: both tickets edit `config.ts`, `package.json`, `.env.example`, README and need DECISIONS.md (absent) so they must be committed sequentially, P-1 first; the P-2 baseline is absent and evals are off-limits, so the "no regression vs baseline v1" acceptance line cannot be demonstrated and neither can unverified README eval counts or the MODEL_QUALITY id; README run-through on a clean clone needs real credentials.

---

## 8. External References

None named by the task beyond in-repo files (both ticket files and `docs/plans/faza-0-poydevor.md` were read in full; `docs/README.md` read for the done procedure). The facts reference path was checked at the plugin cache location. `.env` deliberately not opened.
