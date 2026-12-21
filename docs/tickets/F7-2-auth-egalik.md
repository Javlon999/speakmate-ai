# F7-2 Auth va sessiya egaligi

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Code review (security lens)
Bog'liq: F7-1

## Maqsad

Email auth qo'shish; har socket o'z foydalanuvchisiga bog'lanadi; score, end, text, audio va history uchun egalik guard'i; tugagan sessiyaga yozish taqiqlanadi.

## Yopadigan BDD ssenariylar

```gherkin
F7-S2  Given A o'quvchining sessiyasi
       When  B uning ballini so'raydi, sessiyani tugatadi yoki unga xabar yozadi
       Then  so'rov rad etiladi va log qilinadi

F7-S3  Given sessiya tugagan
       When  unga yangi matn yoki audio yuboriladi
       Then  rad etiladi
```

## TDD: avval yoziladigan testlar

- [ ] egalik guard'i har route va WS xabar turi uchun (Unit + integratsiya)
- [ ] tugagan sessiyaga yozish rad etiladi (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Rozilik (F7-4).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
