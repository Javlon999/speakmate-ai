# SpeakMate docs: plan va ticketlar

Bu papka Faza 5–7 ni spec-driven usulda tugatish uchun. Ish tartibi: plan (spec) → BDD ssenariylar → TDD testlar → ticket → bitta SDLC Factory run.

## Tuzilma

```
docs/
  README.md              shu fayl: qoidalar va umumiy holat
  plans/
    faza-0-poydevor.md   TDD boshlanishidan oldingi ish
    faza-5.md            progress va UI
    faza-6.md            ovoz
    faza-7.md            auth, deploy, pilot
  tickets/
    P-1 ... F7-9         har ticket alohida fayl
```

## Status qoidasi

Har plan va ticket faylining boshida `Status:` qatori bor:

| Status | Ma'nosi |
| --- | --- |
| `todo` | Boshlanmagan |
| `in-progress` | Factory run boshlangan |
| `blocked` | Qaror yoki boshqa ticket kutilmoqda (sababi yoziladi) |
| `done` | Barcha testlar yashil, gate'lar o'tgan, commit yozilgan |

Ticket tugaganda:

1. `Status: done` qiling, `Tugadi:` qatoriga sana va commit hash yozing.
2. Ticketdagi test belgilarini `[x]` qiling.
3. Faza planidagi ticket jadvalida statusni yangilang.
4. BDD yoki TDD ish davomida o'zgargan bo'lsa, avval planni yangilang, keyin ticketni (plan har doim haqiqat manbai).
5. DECISIONS.md ga bitta qisqa saboq yozing.

Faza `done` bo'ladi, qachonki uning barcha ticketlari `done` va Definition of Done bajarilgan bo'lsa.

## Ishlash qoidalari

- Spec yozilmaguncha kod yozilmaydi; gate'da har qaror sababi bilan.
- Test avval yoziladi (qizil), keyin kod (yashil).
- Tekshirilmagan kod shunday deb belgilanadi; qilinmagan ish qilingan deyilmaydi.
- Eval jami raqamdan emas, holat va qismlar bo'yicha o'qiladi; har o'zgarish baseline v1 bilan solishtiriladi.
- Qabul qoidasi natijadan oldin yoziladi; prompt bitta holatga moslanmaydi (3+ takrorlansa, qoida).
- Ball LLM'dan emas, kod rubrikasidan (rubric.ts).
- Auth, foydalanuvchi ma'lumoti va xavfsizlik ticketlari har doim Standard entry point.

## Umumiy holat

| Faza | Plan | Ticketlar | Status |
| --- | --- | --- | --- |
| Poydevor | [faza-0-poydevor.md](plans/faza-0-poydevor.md) | P-1 done, P-3 done, P-2 todo | todo |
| Faza 5 | [faza-5.md](plans/faza-5.md) | F5-1 … F5-5 | todo |
| Faza 6 | [faza-6.md](plans/faza-6.md) | F6-1 … F6-6 | todo |
| Faza 7 | [faza-7.md](plans/faza-7.md) | F7-1 … F7-9 | todo |

## Bajarilish tartibi

1. Poydevor: P-1, P-2, P-3 (P-2 hech qanday kod o'zgarishidan oldin).
2. Faza 5: F5-1 → F5-2 → F5-6 (kesh) → F5-3, F5-4, F5-5.
3. Faza 6: F6-1 (spec gate) → F6-2, F6-3 → F6-4, F6-5, F6-6.
4. Faza 7: F7-1 (spec gate) → F7-2 (Neon → Supabase) → F7-3 (auth), F7-6 → F7-4, F7-5, F7-7 → F7-8 (deploy) → F7-9.

F7-6 (timeout) Faza 6 bilan parallel borishi mumkin. Begona odam faqat F7-3 va F7-4 `done` bo'lgach kiradi.

## Qabul qilingan qarorlar

| Sana | Qaror |
| --- | --- |
| 2026-12-21 | Ticketlar va planlar repodagi `docs/` papkasida; ticket tugasa `done` |
| 2026-12-21 | Plan Claude CLI kontekst hisobotiga moslab tekshirildi (stack, schema, env, LLM chaqiruvlari) |
| 2026-12-21 | Scratch va .bak fayllar, Qdrant va Redis o'chiriladi (P-1) |
| 2026-12-21 | Auth usuli: email (Faza 7) |
| 2026-12-21 | Baza: Poydevor, Faza 5 va Faza 6 davomida hozirgi Neon qoladi. F7-2 da yangi Supabase loyihasiga ko'chiladi (Postgres + pgvector + Storage + Auth) |
| 2026-12-21 | Auth: Supabase Auth, email va parol; Supabase'ga ko'chish bilan keladi (F7-2, F7-3) |
| 2026-12-21 | Xom audio bazaga yozilmaydi: `AudioStore` adapteri orqali dev'da lokal papkaga, F7-2 dan keyin Supabase Storage'ga; bazada faqat fayl yo'li va metadata (Faza 6) |
| 2026-12-21 | Audio 30 kun saqlanadi, keyin avtomatik o'chiriladi (Faza 6) |
| 2026-12-21 | ROADMAP.md va PROJECT_STATE.md koddan tiklanadi (P-1) |
| 2026-12-21 | Baseline uchun uchala eval yurgiziladi (P-2) |
| 2026-12-21 | Auth: email va parol (Faza 7) |
| 2026-12-21 | Deploy: web (React) Vercel'da; backend (Node.js: Fastify, WebSocket, pg-boss worker) Railway'da |
| 2026-12-21 | Avval ishlaydigan birinchi versiya, keyin optimizatsiya; yangi g'oyalar Backlog'ga |
| 2026-12-21 | Kesh va token nazorati birinchi versiyaga kiradi (F5-6) |
| 2026-12-21 | STT va TTS hozir faqat mock. STT F6-1 da 2–3 nomzodni o'z yozuvlarimizda sinab tanlanadi |
| 2026-12-21 | TTS: Azure Neural (inglizcha va o'zbekcha ovozlar) |

## Ochiq savollar

- [ ] STT: F6-1 sinovi natijasiga ko'ra tanlanadi (nomzodlar: OpenAI gpt-transcribe, Deepgram Nova-3, ElevenLabs Scribe v2).

## Backlog (birinchi versiyadan keyin)

Bu yerdagilar hozirgi fazalarga kirmaydi. Birinchi versiya ishlagach, har biri alohida plan va ticketga aylanadi.

| G'oya | Nega keyin |
| --- | --- |
| Google orqali auth | Email va parol pilot uchun yetarli |
| Ovoz sifati: VAD, pauza, doimiy tinglash | Push-to-talk birinchi versiyaga yetarli |
| Talaffuz bahosi, Fluency'ni vaqt ma'lumoti bilan | Avval ovozli pilot ma'lumoti kerak |
| O'zbekcha coach ovozda | Birinchi versiyada ekranda matn |
| TTS kesh: takrorlanadigan iboralar audiosi | Avval qaysi iboralar takrorlanishini o'lchash kerak |
| Mustaqil eval to'plami va o'qituvchi bilan ball tekshiruvi | Pilot sessiyalari kerak |
| Xato turlari ontologiyasi, possessive va verb_form | Sifat ishi, pilotdan keyin |
| RAG yaxshilash (33 chunk, 7 doimiy FAIL); production'dagi so'rov shaklini (tutor xabari qo'shilgan) eval qilish | Avval tashxis |
| pgvector indeksi (HNSW) | 33 chunk'da ketma-ket qidiruv yetarli; chunk'lar ko'paysa kerak |
| CI (GitHub Actions) da test va smoke eval | Testlar yig'ilgach |
| Ko'p agentli dizayn tajribasi | Bitta savol bilan, pilotdan keyin |
