# F7-7 Deploy, pooler, production config

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Feature verification production'da
Bog'liq: F7-3, F7-4, F7-5

## Maqsad

Yangi Supabase loyihasi: schema.sql va migratsiyalar, pgvector, RAG chunk'larini qayta ingest; Supabase Storage bucket (audio, ommaviy emas); tanlangan joyga deploy; production env; pg-boss PGBOSS_DATABASE_URL bilan; /health.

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
