# F7-6 "Ball noto'g'ri" tugmasi

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Light
Asosiy gate: Feature verification
Bog'liq: F7-2

## Maqsad

ScoreCard'da tugma; flag sessiya id'si bilan saqlanadi.

## Yopadigan BDD ssenariylar

```gherkin
F7-S7  Given o'quvchi ballni noto'g'ri deb hisoblaydi
       When  "ball noto'g'ri" tugmasini bosadi
       Then  belgi sessiya id'si bilan saqlanadi
```

## TDD: avval yoziladigan testlar

- [ ] flag yozuvi va API (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Flag'larni avtomatik tahlil qilish.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
