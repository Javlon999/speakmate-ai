# P-3 Test asosi: vitest

Status: todo
Tugadi: -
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

- [ ] config kalitsiz va DATABASE_URL'siz import qilinadi (Unit)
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
