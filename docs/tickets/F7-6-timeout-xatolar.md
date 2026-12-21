# F7-6 Timeout va jim xatolarni yo'qotish

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: QA gates
Bog'liq: F7-1

## Maqsad

Anthropic, OpenAI va Azure chaqiruvlariga timeout; klassifikator xatosi log qilinadi; retrieval xatosi log'da; xato xabarlari bir tilda.

## Yopadigan BDD ssenariylar

```gherkin
F7-S8  Given LLM yoki embedding xizmati javob bermaydi
       When  timeout o'tadi
       Then  o'quvchiga xabar chiqadi, sessiya davom etadi, xato log'da ko'rinadi

F7-S9  Given struggle klassifikatori xato beradi
       When  xabar ishlanadi
       Then  xato log qilinadi, "qiynalmayapti" deb jim o'tib ketilmaydi
```

## TDD: avval yoziladigan testlar

- [ ] timeout o'rami: mock kechikadi (Unit)
- [ ] klassifikator xatosi log qilinadi, jim o'tmaydi (Unit)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Tashqi monitoring xizmati.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
