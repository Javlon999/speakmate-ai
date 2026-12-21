# F5-5 Zaif mavzular va mashq tavsiyasi

Status: todo
Tugadi: -
Faza: Faza 5 ([plan](../plans/faza-5.md))
Entry point: Light
Asosiy gate: Feature verification
Bog'liq: F5-3

## Maqsad

Evidence'dagi xato turlaridan zaif mavzular ro'yxati; practise-map orqali o'zbekcha mashq tavsiyasi.

## Yopadigan BDD ssenariylar

```gherkin
F5-S5  Given oxirgi sessiyalarda bir xato turi eng ko'p takrorlangan
       When  zaif mavzular ochiladi
       Then  u ro'yxatda birinchi turadi va unga mos mashq tavsiyasi o'zbekcha ko'rsatiladi
```

## TDD: avval yoziladigan testlar

- [ ] weakTopics(evidence[]) tartibi (Unit)
- [ ] practise-map bog'lanishi (Unit)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Yangi xato turlari (possessive, verb_form).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
