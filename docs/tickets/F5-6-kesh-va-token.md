# F5-6 Kesh va token nazorati

Status: todo
Tugadi: -
Faza: Faza 5 ([plan](../plans/faza-5.md))
Entry point: Standard
Asosiy gate: Plan gate: prompt tuzilishi va o'lchov usuli
Bog'liq: F5-2

## Maqsad

Birinchi qadam (plan gate): har LLM chaqiruvining o'zgarmas prompt qismi hajmini o'lchash, chunki kontekst hisobotida bu raqam yo'q. Agar prompt model uchun keshning minimal uzunligidan qisqa bo'lsa, kesh u yerda ishlamaydi va asosiy tejash tarix oynasidan keladi; bu DECISIONS.md ga yoziladi. Keyin: tutor, coach, klassifikator, dalil chiqarish va feedback prompt'larini o'zgarmas qism boshida bo'ladigan qilib qayta tuzish va Anthropic prompt caching'ni yoqish; embedding keshi (matn hash'i bo'yicha; embedding OpenAI REST'ga oddiy fetch orqali, text-embedding-3-small, 1024 o'lcham); tarix oynasi; har LLM chaqiruvi uchun token va narx logi. Avval keshsiz o'lchov, keyin kesh bilan.

## Yopadigan BDD ssenariylar

```gherkin
F5-S9  Given bir sessiyada tutor ikkinchi marta chaqiriladi
       When  so'rov yuboriladi
       Then  o'zgarmas system prompt keshdan o'qiladi va logda cache read tokenlari 0 dan katta

F5-S10  Given sessiya tugadi
        When  token logi ko'riladi
        Then  har LLM chaqiruvi uchun input, cache read, cache write va output tokenlari hamda sessiya narxi bor

F5-S11  Given bir xil retrieval so'rovi ikkinchi marta keladi
        When  embedding kerak bo'ladi
        Then  embedding keshdan olinadi, OpenAI qayta chaqirilmaydi

F5-S12  Given sessiyada tarix oynasidan ko'p xabar bor
        When  tutor chaqiriladi
        Then  modelga faqat oxirgi N ta xabar yuboriladi (N spec'da)
```

## TDD: avval yoziladigan testlar

- [ ] prompt tuzilishi va cache_control (Unit)
- [ ] token logi va sessiya narxi (Unit + integratsiya)
- [ ] embedding keshi (Unit)
- [ ] tarix oynasi (Unit)
- [ ] keshsiz va kesh bilan bir xil sessiya: token, narx, eval regressiyasi (Eval)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

TTS keshi, model almashtirish (Sonnet o'rniga Haiku) — Backlog.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
