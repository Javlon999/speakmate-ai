# P-3 Test asosi: vitest

Status: todo
Tugadi: -
Faza: Poydevor ([plan](../plans/faza-0-poydevor.md))
Entry point: Light
Asosiy gate: QA gates
Bog'liq: P-2

## Maqsad

vitest o'rnatish va `npm test`; config faqat kerak bo'lganda API kalitini talab qiladigan qilish; rubric, rules va protocol uchun birinchi unit testlar (rubric:check va rules:check mantig'i ko'chiriladi).

## Yopadigan BDD ssenariylar

```gherkin
P-S3  Given API kalitlari o'rnatilmagan
      When  npm test yurgiziladi
      Then  testlar LLM'siz ishlaydi va yashil chiqadi
```

## TDD: avval yoziladigan testlar

- [ ] config kalitsiz import qilinadi (Unit)
- [ ] rubric.ts holatlari (Unit)
- [ ] rules (struggle regex) holatlari (Unit)
- [ ] protocol sxemalari (Unit)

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
| | | |
