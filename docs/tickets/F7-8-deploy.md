# F7-8 Deploy: Vercel va Railway

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Feature verification production'da
Bog'liq: F7-4, F7-5, F7-6

## Maqsad

Web Vercel'ga (WS manzili env'dan, F5-1), backend va pg-boss worker Railway'ga (start skripti va kerak bo'lsa Dockerfile); production env (Supabase, Anthropic, OpenAI, Azure, STT); CORS va origin production manzillar bilan; /health.

## Yopadigan BDD ssenariylar

```gherkin
F7-S11  Given production manzil
        When  /health so'raladi va baholash navbati ishlaydi
        Then  200 qaytadi va pg-boss production bazasi (Supabase) bilan ishlaydi
```

## TDD: avval yoziladigan testlar

- [ ] production'da /health 200 va baholash navbati ishlaydi (Feature verification)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

CI/CD avtomatlashtirish (agentlar CI config'ga tegmaydi).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
