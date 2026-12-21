# F5-3 Web'da tarix ko'rinishi

Status: todo
Tugadi: -
Faza: Faza 5 ([plan](../plans/faza-5.md))
Entry point: Light
Asosiy gate: Feature verification
Bog'liq: F5-1

## Maqsad

History.tsx: sessiyalar ro'yxati (sana, ballar, eng yangisi birinchi), bo'sh holat, "baholanmoqda" holati; foydalanuvchi tanlash va "Tarix" tugmasi.

## Yopadigan BDD ssenariylar

```gherkin
F5-S1  Given o'quvchida 3 ta tugagan sessiya bor
       When  u "Tarix" ni ochadi
       Then  3 sessiya sana va ballari bilan, eng yangisi birinchi ko'rinadi

F5-S2  Given o'quvchida hali sessiya yo'q
       When  u "Tarix" ni ochadi
       Then  "Hali sessiya yo'q" xabari chiqadi, xato emas

F5-S3  Given sessiya tugagan, lekin baholash hali tugamagan
       When  tarix ochiladi
       Then  o'sha sessiya "baholanmoqda" holatida ko'rinadi
```

## TDD: avval yoziladigan testlar

- [ ] history route: tartib, bo'sh ro'yxat, scores yo'q (Integratsiya)
- [ ] History komponenti: ro'yxat va bo'sh holat (Unit, RTL)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Trend va zaif mavzular (F5-4, F5-5).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
