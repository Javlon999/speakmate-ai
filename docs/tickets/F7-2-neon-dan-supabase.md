# F7-2 Neon'dan Supabase'ga ko'chish

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Plan gate: ko'chish rejasi va orqaga qaytish
Bog'liq: F7-1

## Maqsad

Kodda Neon'ga xos narsa yo'q, shuning uchun ko'chish asosan DATABASE_URL va PGBOSS_DATABASE_URL (to'g'ridan-to'g'ri ulanish) ni almashtirish. Yangi Supabase loyihasi: pgvector kengaytmasi, schema.sql va migratsiyalar, RAG chunk'larini qayta ingest, kerakli ma'lumotni ko'chirish; Storage bucket (audio, ommaviy emas) va AudioStore'ning Supabase adapteri; pg-boss ulanish rejimi; .env.example va README yangilanadi. Ko'chishdan oldin Neon'da eval natijasi olinadi va keyin solishtiriladi.

## Yopadigan BDD ssenariylar

```gherkin
F7-S13  Given baza Neon'dan Supabase'ga ko'chirilgan
        When  eval'lar, matnli va ovozli sessiya ishlaydi
        Then  natijalar Neon'dagi oxirgi o'lchov bilan bir xil, pg-boss va AudioStore (Supabase Storage) ishlaydi
```

## TDD: avval yoziladigan testlar

- [ ] migratsiya va pgvector ingest Supabase'da (Integratsiya)
- [ ] eval natijalari Neon bilan bir xil (Eval)
- [ ] AudioStore shartnoma testi Supabase adapteri bilan (Unit, contract)
- [ ] pg-boss ishi Supabase'da bajariladi (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Auth (F7-3); deploy (F7-8).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
