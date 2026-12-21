# F5-2 Maqsad daraja yagona manbadan

Status: todo
Tugadi: -
Faza: Faza 5 ([plan](../plans/faza-5.md))
Entry point: Light
Asosiy gate: Code review va eval regressiyasi
Bog'liq: F5-1

## Maqsad

index.ts dagi qattiq "B1" olib tashlanadi; session.start va graf `users.target_level` dan o'qiydi.

## Yopadigan BDD ssenariylar

```gherkin
F5-S6  Given foydalanuvchining target_level qiymati A2
       When  yangi sessiya boshlanadi
       Then  tutor va graf A2 bilan ishlaydi, "B1" emas
```

## TDD: avval yoziladigan testlar

- [ ] session.start va graf bir xil darajani oladi (Unit)
- [ ] struggle eval baseline v1 ga nisbatan (Eval)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Darajani avtomatik aniqlash.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
