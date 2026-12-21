# F7-4 Origin, rate limit, sessiya chegarasi

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Code review (security lens)
Bog'liq: F7-3

## Maqsad

WebSocket origin tekshiruvi; foydalanuvchi bo'yicha rate limit; sessiya xabar yoki token chegarasi (tarix oynasi F5-6 da).

## Yopadigan BDD ssenariylar

```gherkin
F7-S4  Given WebSocket ruxsat etilmagan origin'dan ochilmoqda
       When  ulanish so'raladi
       Then  ulanish rad etiladi

F7-S5  Given bitta foydalanuvchi chegaradan ko'p so'rov yubormoqda
       When  chegara oshadi
       Then  so'rovlar vaqtincha rad etiladi va xabar chiqadi

F7-S10  Given sessiya xabar yoki token chegarasiga yetdi
        When  yangi xabar keladi
        Then  o'quvchiga sessiyani tugatish taklif qilinadi
```

## TDD: avval yoziladigan testlar

- [ ] origin tekshiruvi (Unit)
- [ ] rate limiter (Unit)
- [ ] sessiya chegarasi (Unit)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Oylik kvota va billing.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
