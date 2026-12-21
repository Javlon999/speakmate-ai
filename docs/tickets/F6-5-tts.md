# F6-5 Text-to-speech va o'ynatish

Status: todo
Tugadi: -
Faza: Faza 6 ([plan](../plans/faza-6.md))
Entry point: Light
Asosiy gate: Feature verification
Bog'liq: F6-4

## Maqsad

Inglizcha tutor javobini ovozda o'ynatish; coach izohi spec qaroriga ko'ra.

## Yopadigan BDD ssenariylar

```gherkin
F6-S2  Given tutor inglizcha javob berdi
       When  javob tayyor bo'ladi
       Then  u ovozda o'ynaladi; o'zbekcha coach izohi spec qaroriga ko'ra chiqadi
```

## TDD: avval yoziladigan testlar

- [ ] TTS adapter shartnomasi (Unit, contract)
- [ ] 5 ta ovozli sessiya (Feature verification)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Talaffuz bahosi.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
