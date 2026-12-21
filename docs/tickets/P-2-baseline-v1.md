# P-2 Baseline v1

Status: todo
Tugadi: -
Faza: Poydevor ([plan](../plans/faza-0-poydevor.md))
Entry point: Light
Asosiy gate: Plan gate: solishtirish formati oldindan yozilgan
Bog'liq: P-1

## Maqsad

eval:struggle, eval:retrieval va eval:scoring ni hech qanday kod o'zgarishidan oldin bir marta yurgizish; natijani har holat bo'yicha, commit hash, model id va sana bilan `evals/baseline-v1/` ga saqlash; DECISIONS.md ga yozish.

## Yopadigan BDD ssenariylar

```gherkin
P-S2  Given eval:struggle, eval:retrieval va eval:scoring
      When  hech qanday kod o'zgarishidan oldin bir marta yurgiziladi
      Then  natija commit hash, model id va sana bilan baseline v1 sifatida saqlanadi
```

## TDD: avval yoziladigan testlar

- [ ] Baseline fayllari mavjud va har eval uchun holat darajasidagi natija bor (Eval)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Eval to'plamlarini o'zgartirish; promptlarni tuzatish.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
