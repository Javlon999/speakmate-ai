SpeakMate AI

An AI speaking tutor for Uzbek learners of English. The tutor keeps a conversation going in English. When the learner struggles (stays silent, says "I don't know", mixes in Uzbek, or doesn't answer the question), an Uzbek-speaking coach steps in, explains briefly, and hands the conversation back to English.

Built as a learning project and a startup MVP: Node.js, agents, RAG, and (later) voice.

Status
Phase	State
Text chat MVP (WebSocket, streaming, sessions in Postgres, React UI)	done
Agent workflow and struggle detection	done
RAG over a small Uzbek grammar knowledge base	done, with known quality limits (see below)
Scoring and Uzbek feedback	in progress (evidence schema written)
Progress tracking and dashboard	planned
Voice (speech-to-text, text-to-speech)	planned
Pilot with real learners	planned
How it works
loadContext -> detect -> (struggling?) -> retrieve -> coach (Uzbek)
                      \-> tutor (English)
                                         -> persist
detect: rules catch clear language difficulty without an LLM call; everything else goes to a Claude classifier that returns validated JSON (zod). Language difficulty and content difficulty are treated as different things.
retrieve: embeds the last tutor message plus the learner's text and searches 33 grammar, vocabulary and phrase chunks in Postgres with pgvector.
coach: replies in Uzbek, does not guess what the learner meant, and uses the retrieved chunks as reference notes only when relevant.
tutor: replies in English with one question; after the coach it confirms and corrects the learner's retry.
Scoring design: the LLM only extracts evidence per utterance (error type, whether meaning broke, fillers, switching to Uzbek). The score itself is computed by code from a rubric, so the same evidence always gives the same score.
Stack

Node.js, TypeScript, Fastify with WebSocket, LangGraph.js, Claude API (Haiku for tutor and classifier), Postgres with pgvector (Neon), OpenAI text-embedding-3-small (1024 dimensions), React and Vite, zod.

Evaluation

Changes are measured on small datasets in src/eval/, not by feel.

Struggle detection: 36/38 correct on 38 hand-written examples, stable across three runs. The two misses are known limitations.
Retrieval: Top-1 33/48 and Top-3 41/48 on 48 questions, using the learner's sentence only. This does not match production, where the query also includes the tutor's last message. In small synthetic checks, adding the tutor's message helped some cases and hurt others, so this is not settled.
Known weakness: embeddings capture what a sentence is about (school, park) rather than which grammar mistake it contains, and they are weak on Uzbek questions. A grammar-only filter was tested and did not beat unfiltered search, so it was not adopted. Next ideas: have the detector return a short error type for the query, or add keyword search alongside embeddings.
Run locally

You need Node.js 20+, a Postgres database with the pgvector extension (for example a free Neon project), and API keys.

bash
npm install
cp .env.example .env     # fill in the values listed in the file
npm run db:migrate       # create tables
npm run rag:ingest       # embed and store the knowledge chunks
npm run dev              # backend on http://localhost:3000 (/health, /ws)

Frontend:

bash
cd web
npm install
npm run dev              # http://localhost:5173

Useful scripts: npm run typecheck, npm run eval:struggle, npm run eval:retrieval (add -- --topics=grammar,phrases to filter).

Project layout
src/agent/     graph, nodes, struggle detection (rules + classifier)
src/llm/       Claude client, tutor and coach prompts
src/rag/       knowledge chunks, vector search
src/scoring/   evidence schema for the scoring phase
src/eval/      evaluation datasets
src/scripts/   ingest, evals, checks
web/           React chat UI