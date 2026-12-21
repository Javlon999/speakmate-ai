# F6-1 Ovoz spec'i va qarorlari

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Standard
Asosiy gate: Spec gate
Bog'liq: F5-2

## Maqsad

STT sinovi: 10–15 ta o'z yozuvingiz (o'zbekcha aksent, ataylab grammar xatolari bilan) 2–3 nomzodda transkript qilinadi; xato saqlanishi, xatolar soni, kechikish va narx jadvali DECISIONS.md ga. Keyin faza-6.md dagi qolgan qarorlar: STT va TTS xizmati, audio format, eng uzun yozuv, kechikish byudjeti, coach ovozi.

## Yopadigan BDD ssenariylar

```gherkin
F6-S1  Given mikrofon ruxsati berilgan
       When  o'quvchi tugmani bosib gapiradi va qo'yib yuboradi
       Then  transkript chatda ko'rinadi va tutor javobi keladi

F6-S2  Given tutor inglizcha javob berdi
       When  javob tayyor bo'ladi
       Then  u ovozda o'ynaladi; o'zbekcha coach izohi spec qaroriga ko'ra chiqadi

F6-S3  Given mikrofon ruxsati rad etilgan
       When  o'quvchi gapirmoqchi bo'ladi
       Then  aniq o'zbekcha xabar chiqadi va matn bilan davom etish mumkin

F6-S4  Given yozuv bo'sh yoki juda qisqa
       When  u yuboriladi
       Then  "eshitilmadi, qayta urinib ko'ring" chiqadi va grafga hech narsa yuborilmaydi

F6-S5  Given yozuv ruxsat etilgan uzunlikdan uzun
       When  u yuboriladi
       Then  server uni rad etadi yoki spec'dagidek kesadi

F6-S6  Given speech-to-text xizmati xato beradi yoki javob bermaydi
       When  audio yuborilgan
       Then  timeout'dan keyin xabar chiqadi, sessiya buzilmaydi, xato log qilinadi

F6-S7  Given ovozli sessiya tugadi
       When  baholash ishlaydi
       Then  ball va o'zbekcha feedback keladi, transkriptdagi tinish belgisi yo'qligi baholashni buzmaydi

F6-S8  Given o'quvchi ovozli xabar yubordi
       When  sessiya saqlanadi
       Then  audio fayl AudioStore'da, bazada faqat uning yo'li va metadata, transkript bazada

F6-S9  Given audio saqlash muddati o'tgan
       When  tozalash ishi ishlaydi
       Then  eski audio fayllar o'chiriladi, transkriptlar qoladi

F6-S10  Given o'quvchi "he go to school yesterday" deb gapiradi
        When  transkript olinadi
        Then  transkriptda xato saqlanadi ("he go"), STT uni "he went" ga tuzatmaydi
```

## TDD: avval yoziladigan testlar

- [ ] STT sinov to'plami va natija jadvali (Eval)
- [ ] Spec gate tasdig'i

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Implementatsiya.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
