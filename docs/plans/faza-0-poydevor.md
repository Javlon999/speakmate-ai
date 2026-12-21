# Poydevor: TDD boshlanishidan oldin

Status: todo
Yangilangan: 2026-12-21

## Maqsad

Poydevor tugagach, har keyingi ticket testdan boshlanadi va baseline bilan solishtiriladi.

## Hozirgi holat

Audit va kontekst hisoboti (21.12.2026): unit yoki integratsiya testlari yo'q; config import paytida ANTHROPIC_API_KEY ni talab qiladi va DATABASE_URL bo'lmasa xato tashlaydi; ROADMAP.md va PROJECT_STATE.md repoda yo'q; README va .env.example eskirgan (ANTHROPIC_MODEL o'qilmaydi, Qdrant va Redis ishlatilmaydi, PGBOSS_DATABASE_URL yo'q); db:up uchun compose fayl yo'q; eval raqamlari tasdiqlanmagan.

## Spec qarorlari

Spec gate'da tasdiqlanadi. `___` bo'lgan joylar ochiq.

- Baseline v1 hech qanday kod o'zgarishidan oldin olinadi.
- Test runner: vitest.
- Mavjud `rubric:check` va `rules:check` mantig'i vitest'ga ko'chiriladi.

## BDD ssenariylar

```gherkin
P-S1  Given repo toza klon qilingan
      When  README va .env.example bo'yicha o'rnatiladi
      Then  server va web ishga tushadi, eskirgan o'zgaruvchi (Qdrant, Redis, ANTHROPIC_MODEL) yo'q

P-S2  Given eval:struggle, eval:retrieval va eval:scoring
      When  hech qanday kod o'zgarishidan oldin bir marta yurgiziladi
      Then  natija commit hash, model id va sana bilan baseline v1 sifatida saqlanadi

P-S3  Given API kalitlari va DATABASE_URL o'rnatilmagan
      When  npm test yurgiziladi
      Then  unit testlar LLM'siz va bazasiz ishlaydi va yashil chiqadi
```

## TDD testlar

| Ssenariy | Test | Tur |
| --- | --- | --- |
| P-S1 | Toza klonda README bo'yicha ishga tushirish | Feature verification |
| P-S2 | Baseline fayli commit, model id va har eval bo'yicha holatlar bilan | Eval |
| P-S3 | config kalitsiz va DATABASE_URL'siz import qilinadi; rubric, rules, protocol unit testlari | Unit |

## Ticketlar

| Ticket | Yopadi | Entry point | Asosiy gate | Status |
| --- | --- | --- | --- | --- |
| [P-1](../tickets/P-1-hujjat-va-config.md) Hujjat va config haqiqati | S1 | Light | Code review: hujjat koddan farq qilmasin | done |
| [P-2](../tickets/P-2-baseline-v1.md) Baseline v1 | S2 | Light | Plan gate: solishtirish formati oldindan yozilgan | todo |
| [P-3](../tickets/P-3-test-asosi.md) Test asosi: vitest | S3 | Light | QA gates | done |

## Definition of Done

P-S1, P-S2, P-S3 bajarilgan; `npm test` yashil; baseline v1 DECISIONS.md da.

## O'zgarishlar tarixi

- 2026-12-21: birinchi versiya.
