# F6-6 Ovozli eval holatlari

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Light
Asosiy gate: QA gates: baseline bilan solishtirish
Bog'liq: F6-2

## Maqsad

Tinish belgisiz transkriptlar uchun 5+ eval holati; ovozli sessiya baholanishini tekshirish; 10 daqiqalik sessiya narxini o'lchash.

## Yopadigan BDD ssenariylar

```gherkin
F6-S7  Given ovozli sessiya tugadi
       When  baholash ishlaydi
       Then  ball va o'zbekcha feedback keladi, transkriptdagi tinish belgisi yo'qligi baholashni buzmaydi
```

## TDD: avval yoziladigan testlar

- [ ] yangi eval holatlari baseline bilan (Eval)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Fluency rubrikasini vaqt ma'lumoti bilan o'zgartirish.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
