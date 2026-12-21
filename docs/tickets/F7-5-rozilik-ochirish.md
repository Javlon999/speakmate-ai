# F7-5 Rozilik va ma'lumotni o'chirish

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Spec gate va integratsiya testlari
Bog'liq: F7-3

## Maqsad

O'zbekcha rozilik ekrani (audio ham); rozilik bo'lmaguncha sessiya yo'q; o'chirish so'rovi va kaskad (baza, Storage'dagi audio, Supabase Auth foydalanuvchisi).

## Yopadigan BDD ssenariylar

```gherkin
F7-S1  Given yangi foydalanuvchi
       When  u ro'yxatdan o'tadi
       Then  rozilik matni ko'rsatiladi va qabul qilinmaguncha sessiya boshlanmaydi

F7-S6  Given o'quvchi ma'lumotini o'chirishni so'raydi
       When  o'chirish bajariladi
       Then  uning sessiyalari, xabarlari, ballari, feedback'i va audio fayllari qolmaydi
```

## TDD: avval yoziladigan testlar

- [ ] rozilik bo'lmaguncha session.start rad etiladi (Integratsiya)
- [ ] o'chirish kaskadi Supabase'da va Storage'da (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Admin panel.

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
