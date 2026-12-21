# P-1 Hujjat va config haqiqati

Status: done
Tugadi: 2026-12-21 c3e306e (review fix eb1e863)
Faza: Poydevor ([plan](../plans/faza-0-poydevor.md))
Entry point: Light
Asosiy gate: Code review: hujjat koddan farq qilmasin
Bog'liq: yo'q

## Maqsad

ROADMAP.md va PROJECT_STATE.md ni koddan tiklash; README (status, layout, Node >=22, eval sonlari, skriptlar), .env.example (MODEL_FAST, MODEL_QUALITY, PGBOSS_DATABASE_URL qo'shish; ANTHROPIC_MODEL, QDRANT_URL, REDIS_URL olib tashlash) va config.ts ni moslash; db:up/db:down uchun compose fayl qo'shish yoki skriptlarni olib tashlash; MODEL_QUALITY standart id'sini tekshirish; scratch va .bak fayllarni tozalash.

## Yopadigan BDD ssenariylar

```gherkin
P-S1  Given repo toza klon qilingan
      When  README va .env.example bo'yicha o'rnatiladi
      Then  server va web ishga tushadi, eskirgan o'zgaruvchi (Qdrant, Redis, ANTHROPIC_MODEL) yo'q
```

## TDD: avval yoziladigan testlar

- [ ] Toza klonda README bo'yicha server va web ishga tushadi (Feature verification)
- [x] config.ts da ishlatilmaydigan o'zgaruvchi yo'q (Unit yoki typecheck)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Kod mantig'ini o'zgartirish (faqat hujjat va config).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| Code review | approve | CR-001 tuzatildi (PGBOSS_DATABASE_URL config orqali); CR-002, CR-003 fix-later |
| QA gates | passed | typecheck, npm test, web build, web lint |
| Baseline v1 | tasdiqlanmagan | P-2 bu runda yo'q: baseline v1 ga nisbatan regressiya yo'q bandi isbotlanmagan |
| README toza klon | bajarilmagan | haqiqiy kalit va baza kerak: qo'lda tekshiruv, katak belgilanmadi |
