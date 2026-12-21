# F6-3 Haqiqiy speech-to-text adapteri

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Standard
Asosiy gate: Plan gate: timeout va xarajat
Bog'liq: F6-1

## Maqsad

Tanlangan xizmat uchun STT adapteri, mavjud interfeysga mos; timeout va xato xaritasi.

## Yopadigan BDD ssenariylar

```gherkin
F6-S1  Given mikrofon ruxsati berilgan
       When  o'quvchi tugmani bosib gapiradi va qo'yib yuboradi
       Then  transkript chatda ko'rinadi va tutor javobi keladi

F6-S6  Given speech-to-text xizmati xato beradi yoki javob bermaydi
       When  audio yuborilgan
       Then  timeout'dan keyin xabar chiqadi, sessiya buzilmaydi, xato log qilinadi

F6-S10  Given o'quvchi "he go to school yesterday" deb gapiradi
        When  transkript olinadi
        Then  transkriptda xato saqlanadi ("he go"), STT uni "he went" ga tuzatmaydi
```

## TDD: avval yoziladigan testlar

- [ ] adapter interfeys shartnomasi (Unit, contract)
- [ ] timeout va xato xaritasi (Unit)
- [ ] STT sinov to'plamida xatolar saqlanadi (Eval)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

TTS (F6-5).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
