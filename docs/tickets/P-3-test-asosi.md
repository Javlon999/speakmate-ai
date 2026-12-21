# P-3 Test asosi: vitest

Status: done
Tugadi: 2026-12-21 cde063b (review fix f32470b)
Faza: Poydevor ([plan](../plans/faza-0-poydevor.md))
Entry point: Light
Asosiy gate: QA gates
Bog'liq: P-2

## Maqsad

vitest o'rnatish va `npm test`; config faqat kerak bo'lganda ANTHROPIC_API_KEY va DATABASE_URL ni talab qiladigan qilish (hozir import paytida talab qiladi); rubric, rules va protocol uchun birinchi unit testlar (rubric:check va rules:check mantig'i ko'chiriladi).

## Yopadigan BDD ssenariylar

```gherkin
P-S3  Given API kalitlari va DATABASE_URL o'rnatilmagan
      When  npm test yurgiziladi
      Then  unit testlar LLM'siz va bazasiz ishlaydi va yashil chiqadi
```

## TDD: avval yoziladigan testlar

- [x] config kalitsiz va DATABASE_URL'siz import qilinadi (Unit)
- [x] rubric.ts holatlari (Unit)
- [x] rules (struggle regex) holatlari (Unit)
- [x] protocol sxemalari (Unit)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Route va WebSocket integratsiya testlari (ular faza ticketlarida).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| Code review | approve | CR-001 va CR-004 tuzatildi; CR-002, CR-003 fix-later |
| QA gates | passed | typecheck, npm test, web build, web lint |
| Baseline v1 | tasdiqlanmagan | P-2 bu runda yo'q: bog'liqlik bajarilmagan, regressiya bandi isbotlanmagan |
