# F7-3 Supabase Auth va sessiya egaligi

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Code review (security lens)
Bog'liq: F7-2

## Maqsad

Supabase Auth bilan email va parol: web'da ro'yxatdan o'tish, kirish, parolni tiklash; backend har WebSocket va HTTP so'rovda Supabase token'ini tekshiradi; users jadvali Supabase foydalanuvchi id'siga bog'lanadi; score, end, text, audio va history uchun egalik guard'i; tugagan sessiyaga yozish taqiqlanadi.

## Yopadigan BDD ssenariylar

```gherkin
F7-S2  Given A o'quvchining sessiyasi
       When  B uning ballini so'raydi, sessiyani tugatadi yoki unga xabar yozadi
       Then  so'rov rad etiladi va log qilinadi

F7-S3  Given sessiya tugagan
       When  unga yangi matn yoki audio yuboriladi
       Then  rad etiladi

F7-S14  Given ro'yxatdan o'tgan foydalanuvchi
        When  noto'g'ri parol bilan kiradi yoki token'siz WebSocket ochadi
        Then  kirish va ulanish rad etiladi
```

## TDD: avval yoziladigan testlar

- [ ] Supabase token'i server'da tekshiriladi (Unit)
- [ ] token'siz yoki eskirgan token bilan WS rad etiladi (Integratsiya)
- [ ] egalik guard'i har route va WS xabar turi uchun (Unit + integratsiya)
- [ ] tugagan sessiyaga yozish rad etiladi (Integratsiya)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Google auth (Backlog); rozilik (F7-5).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
