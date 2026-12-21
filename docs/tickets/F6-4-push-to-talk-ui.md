# F6-4 Push-to-talk UI

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Light
Asosiy gate: Feature verification
Bog'liq: F6-2

## Maqsad

React'da yozish tugmasi, mikrofon ruxsati, holatlar (yozilmoqda, yuborildi, xato), ruxsat bo'lmasa matnga qaytish.

## Yopadigan BDD ssenariylar

```gherkin
F6-S1  Given mikrofon ruxsati berilgan
       When  o'quvchi tugmani bosib gapiradi va qo'yib yuboradi
       Then  transkript chatda ko'rinadi va tutor javobi keladi

F6-S3  Given mikrofon ruxsati rad etilgan
       When  o'quvchi gapirmoqchi bo'ladi
       Then  aniq o'zbekcha xabar chiqadi va matn bilan davom etish mumkin
```

## TDD: avval yoziladigan testlar

- [ ] yozuvchi holat mashinasi (Unit, web)
- [ ] haqiqiy mikrofon bilan sessiya (Feature verification)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Doimiy tinglash, VAD.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
