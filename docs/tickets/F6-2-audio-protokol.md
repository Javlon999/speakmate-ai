# F6-2 Audio protokol va server handler

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Standard
Asosiy gate: Code review
Bog'liq: F6-1

## Maqsad

index.ts da `audio` xabarini ishlash: sxema tekshiruvi, o'lcham chegarasi, bo'sh audio, STT → grafga matn; `AudioStore` interfeysi va lokal adapteri (Supabase adapteri F7-2 da), bazada faqat yo'l va metadata; muddati o'tgan audio uchun tozalash ishi.

## Yopadigan BDD ssenariylar

```gherkin
F6-S1  Given mikrofon ruxsati berilgan
       When  o'quvchi tugmani bosib gapiradi va qo'yib yuboradi
       Then  transkript chatda ko'rinadi va tutor javobi keladi

F6-S4  Given yozuv bo'sh yoki juda qisqa
       When  u yuboriladi
       Then  "eshitilmadi, qayta urinib ko'ring" chiqadi va grafga hech narsa yuborilmaydi

F6-S5  Given yozuv ruxsat etilgan uzunlikdan uzun
       When  u yuboriladi
       Then  server uni rad etadi yoki spec'dagidek kesadi

F6-S8  Given o'quvchi ovozli xabar yubordi
       When  sessiya saqlanadi
       Then  audio fayl AudioStore'da, bazada faqat uning yo'li va metadata, transkript bazada

F6-S9  Given audio saqlash muddati o'tgan
       When  tozalash ishi ishlaydi
       Then  eski audio fayllar o'chiriladi, transkriptlar qoladi
```

## TDD: avval yoziladigan testlar

- [ ] audio xabari sxemasi: format, bo'sh, o'lcham (Unit)
- [ ] audio handler STT mock bilan grafni chaqiradi (Integratsiya)
- [ ] AudioStore shartnoma testi, lokal adapter (Unit, contract)
- [ ] bazada audio bayt yo'q, faqat yo'l (Integratsiya)
- [ ] muddati o'tgan audio tozalanadi (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Haqiqiy STT xizmati (F6-3).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
