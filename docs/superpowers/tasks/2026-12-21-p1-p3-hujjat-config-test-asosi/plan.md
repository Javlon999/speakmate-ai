# P-1 + P-3 Implementation Plan

Goal: P-1 aligns docs/config with the code; P-3 adds vitest and keyless config. Order is fixed: P-1 first, then P-3 (P-3's config test targets P-1's final schema). Commit per task group using the repository's existing convention (short free-form messages); never stage `docs/superpowers/`. Each ticket is approved or rejected independently at the plan gate.

## Acceptance criteria (cross-cutting)

- No paid eval is run (eval:struggle, eval:retrieval, eval:scoring) and `.env` is never opened. QA = `npm run typecheck`, `npm test` (P-3), web build; none call Anthropic/OpenAI.
- "No eval regression vs baseline v1": NOT EVIDENCED. Neither ticket touches prompts, graph or scoring logic; P-2 not run, no baseline exists. Written in each ticket's gate log as exactly that, never as passed.
- README eval counts (36/38, 33/48, 41/48) stay labelled "not re-verified in this run"; no new numbers.
- Assumption: `docs/DECISIONS.md` is created by P-1 and appended by P-3 (no file exists; location unstated anywhere). If P-1 is rejected, P-3 creates it.

---

## Ticket P-1 Hujjat va config haqiqati

Scope: docs and config only, no logic change.

Acceptance criteria:
- ROADMAP.md and PROJECT_STATE.md exist at repo root, each claim tagged `verified in code` or `unverified`; no invented history.
- README matches code: status, layout (incl. `src/queue`, `src/routes`, `src/adapters`, `src/scoring`, `src/db`), Node >=22, full scripts list, DB setup via hosted Postgres with pgvector, eval counts labelled unverified.
- `.env.example` has MODEL_FAST, MODEL_QUALITY, PGBOSS_DATABASE_URL; no ANTHROPIC_MODEL, QDRANT_URL, REDIS_URL.
- config.ts has no unused key; `db:up`/`db:down` removed; scratch and `.bak` files deleted; DECISIONS.md has a short lesson.
- Manual, NOT executed: README clean-clone run-through (needs real credentials). Its ticket box stays unticked with the note "manual check not executed".

### Task P1-1 — config.ts schema cleanup
Files: `src/config.ts:9-11`. Remove `QDRANT_URL`, `REDIS_URL`; add `PGBOSS_DATABASE_URL: z.string().url().optional()`. Change `scoring-queue.ts:53` NOT (logic out of scope; it keeps raw `process.env`).
Test-first: no — config-only; verified by Grep that every schema key has a reader (`ANTHROPIC_API_KEY, MODEL_FAST, MODEL_QUALITY, OPENAI_API_KEY, PORT, DATABASE_URL`) and zero hits for `QDRANT|REDIS` in `src`. PGBOSS_DATABASE_URL is declared but read via `process.env`; record that in DECISIONS.md rather than rewiring. Run `npx tsc --noEmit --noUnusedLocals` as supplementary evidence only (does not detect unused schema keys). A permanent unit test lands in P-3-5.

### Task P1-2 — MODEL_QUALITY default id (unverified)
Files: `src/config.ts:6`, `.env.example`. The id cannot be verified offline. Decision: set default to `claude-sonnet-5-5`, because it was the id in the old `.env.example` and matches the `claude-haiku-5-5` naming of MODEL_FAST; the current `claude-sonnet-5` has no recorded reason. Write "unverified offline; confirm with a models listing before relying on it" in `.env.example`, PROJECT_STATE.md and DECISIONS.md. This is a one-line default change in a paid call path (`feedback.ts:104`); flag it at the plan gate.
Test-first: no — constant change; P-3-5 asserts the default.

### Task P1-3 — `.env.example`
Add MODEL_FAST, MODEL_QUALITY, PGBOSS_DATABASE_URL (comment: direct non-pooler connection, per `scoring-queue.ts:52`); remove ANTHROPIC_MODEL, QDRANT_URL, REDIS_URL. Placeholders only; do not open `.env`.
Test-first: no — template file; Grep confirms the three removed names are absent from the repo (excluding docs history).

### Task P1-4 — remove db:up / db:down
Files: `package.json:30-31`. Delete both scripts (decided: no compose file). Fix the trailing comma on the previous line.
Test-first: no — `npm run typecheck` still runs and Grep shows no `db:up|db:down` references.

### Task P1-5 — delete scratch files
`git rm apply-grammar-labels.mjs fix-jsonl.mjs show-real.mjs src/eval/scoring-sessions.jsonl.bak src/eval/scoring.jsonl.bak2`. First Grep package.json, `src`, README, docs for each filename and stop if a live reference appears. Keep live `scoring.jsonl` and `scoring-sessions.jsonl`.
Test-first: no — deletion; evidence is the Grep and a clean typecheck.

### Task P1-6 — README
Rewrite stale parts of `README.md`: status table (scoring and queue exist), layout, Node >=22 (was 20+), all scripts from package.json, hosted-Postgres+pgvector setup replacing local DB, stack line (Haiku tutor, MODEL_QUALITY feedback). Eval counts kept with "not re-verified in this run". Keep README's existing plain format; edit sections, not whole file.
Test-first: no — docs; code review checks each claim against `package.json` and `src/`.

### Task P1-7 — ROADMAP.md, PROJECT_STATE.md, DECISIONS.md
Create from verifiable sources (`src/` tree, package.json, docs/README.md, docs/plans). Tag each claim verified or unverified. DECISIONS.md: lesson ("docs and env drifted from code; unused env keys and missing compose file went unnoticed"), plus the assumption, the MODEL_QUALITY decision, and the PGBOSS_DATABASE_URL note.
Test-first: no — docs.

### Task P1-8 — Quality check and commit P-1
Run `npm run typecheck` and the web build (`web/` `npm run build`). Commit only P-1 files (explicit paths: config.ts, .env.example, package.json, README.md, ROADMAP.md, PROJECT_STATE.md, docs/DECISIONS.md, deleted files).
Test-first: no — verification and commit.

### Task P1-9 — Mark P-1 done (after review and QA only)
Separate small commit after code review and QA pass: in `docs/tickets/P-1-hujjat-va-config.md` set `Status: done`, `Tugadi: 2026-12-21 <P1-8 hash>`, tick the "no unused variable" box; leave the clean-clone box unticked (manual, not executed); gate log notes baseline line "not evidenced". Update the P-1 row in `docs/plans/faza-0-poydevor.md:50` and docs/README.md only where it lists the ticket (the Poydevor phase stays todo: P-2 not done).
Test-first: no — bookkeeping.

---

## Ticket P-3 Test asosi: vitest

Dependency: P-2 not run; stated, not satisfied.

Acceptance criteria:
- `npm test` is green with no network, keys or DB; vitest does not collect `src/scripts`.
- config imports without ANTHROPIC_API_KEY and DATABASE_URL; `pool` and `anthropic` fail only on first use, with the existing Uzbek message.
- Unit tests cover rubric.ts, rules.ts (struggle regex), protocol.ts schemas, ported from rubric-check / rules-check / protocol-check.
- Typecheck passes; web build unaffected; DECISIONS.md lesson appended.
- Baseline line: not evidenced (see top).

Design (state in DECISIONS.md): keys optional in the schema; `pool` and `anthropic` keep their exported names and types but become lazy `Proxy` wrappers that build the real object on first property access. All 13+ importers stay untouched. Alternative rejected: lazy getter functions, which would force edits in every importer and widen a "light" ticket. Proxy cost: indirection, and `instanceof` is not preserved (no importer relies on it; Grep to confirm).

### Task P3-1 — install vitest
`npm i -D vitest@<pin exact version compatible with Node >=22 and TS 7; check its peer/engines fields>`; add `"test": "vitest run"`. Create `vitest.config.ts` with `include: ["src/**/*.test.ts"]`, `exclude: ["src/scripts/**", "node_modules/**"]`. Tests live next to code in `src` so `tsc` typechecks them; import from `vitest` explicitly. If vitest and TS 7 clash, return the finding rather than downgrade silently.
Test-first: no — tooling; `npx vitest run` with no tests exits cleanly (use `--passWithNoTests` only in this check).

### Task P3-2 — rubric tests
`src/scoring/rubric.test.ts`: port all groups of `src/scripts/rubric-check.ts` (75 for 6 clean/3 minor/1 broken, null on empty, vocabulary-only, "other" ignored, auxiliary 50, fluency thresholds, Uzbek exclusions) using its builders.
Test-first: yes — each ported case fails if the matching `rubric.ts` rule is altered; run red by temporarily changing a WEIGHT, then restore.

### Task P3-3 — rules tests
`src/agent/rules.test.ts`: first run `npm run rules:check` (offline) and record which of the 14 cases pass; table-driven test from its `cases[]` expected verdicts, one `it.each`. A case that fails against current code is reported to the caller (and left as a failing or `it.fails` test with a note), never loosened.
Test-first: yes — assertion on `detectByRules(text).verdict` fails for any wrong verdict.

### Task P3-4 — protocol tests
`src/protocol.test.ts`: the 4 `safeParse` cases of protocol-check.ts (valid text message passes; empty text, sessionId `"123"`, unknown type `video` fail), plus one valid `ServerMessage` case built from `src/protocol.ts:24` shapes.
Test-first: yes — each `success` flag asserted explicitly.

### Task P3-5 — keyless config, lazy pool and client
Files: `src/config.ts` (ANTHROPIC_API_KEY `.optional()`; add exported `requireConfig(key: "ANTHROPIC_API_KEY" | "DATABASE_URL"): string` throwing "<KEY> .env da yo'q"), `src/db/pool.ts` (lazy Proxy, binds functions, calls `requireConfig`), `src/llm/client.ts:4` (same for `anthropic`). Keep `MODEL` unchanged. Helper shape, new symbol only:
```ts
export function lazy<T extends object>(make: () => T): T {
  let inst: T | undefined;
  return new Proxy({} as T, { get(_, p) { inst ??= make(); const v = Reflect.get(inst, p); return typeof v === "function" ? v.bind(inst) : v; } });
}
```
Place `lazy` in `src/lib/lazy.ts`. `src/config.test.ts`: with `vi.stubEnv`/`vi.resetModules` and keys unset, `import("./config.js")` resolves; key set equals the 7 expected keys (no QDRANT/REDIS/ANTHROPIC_MODEL) and MODEL_QUALITY default is `claude-sonnet-5-5`; `pool.query` access throws the DATABASE_URL message; `anthropic` access without key throws on use only. Verify scripts that guard `config.DATABASE_URL` themselves (`migrate.ts:5`, `db-check.ts:4`) still behave, and that `npm run typecheck` passes with the optional key type.
Test-first: yes — config import test fails today (zod throws on missing ANTHROPIC_API_KEY; pool throws at import).

### Task P3-6 — README, DECISIONS, quality check, commit P-3
README: add `npm test` to scripts and note keys optional until used. Append DECISIONS.md lesson and the design above. Run `npm run typecheck`, `npm test`, web build. Commit only P-3 files (package.json, package-lock.json, vitest.config.ts, src tests, config.ts, pool.ts, client.ts, lib/lazy.ts, README.md, docs/DECISIONS.md).
Test-first: no — verification and commit.

### Task P3-7 — Mark P-3 done (after review and QA only)
Separate small commit: `docs/tickets/P-3-test-asosi.md` `Status: done`, `Tugadi: 2026-12-21 <P3-6 hash>`, tick the four test boxes only if they passed; update P-3 row at `docs/plans/faza-0-poydevor.md:52` and docs/README.md ticket mention. Gate log: baseline line "not evidenced; P-2 not run". Poydevor phase stays todo.
Test-first: no — bookkeeping.

---

## Negative-constraint pass

- No paid evals / no `.env`: no task runs `eval:*` or reads `.env`; QA lists only typecheck, test, web build. Honored by P1-8, P3-6.
- Eval counts not invented: P1-6 keeps old numbers labelled. P-2 not claimed: top criteria, P1-9, P3-7.
- P-1 no logic changes: P1-1..P1-7 touch config/docs only (P1-2 changes a default string, flagged); lazy logic is P-3 only.
- Tests without network/keys/DB and not collecting `src/scripts`: P3-1 config, P3-5 stubs env.
- Done-marking only after review and QA: P1-9, P3-7 are last per ticket.
