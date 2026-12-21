# F7-1 Auth va pilot spec'i

Status: todo
Tugadi: -
Faza: Faza 7 ([plan](../plans/faza-7.md))
Entry point: Standard
Asosiy gate: Spec gate
Bog'liq: F6-1

## Maqsad

faza-7.md dagi `___` qarorlarini to'ldirish: Neon keyin nima bo'ladi, rozilik matni, o'chirish qamrovi, limitlar, timeout'lar; Supabase Auth oqimi (ro'yxatdan o'tish, kirish, parolni tiklash) va users jadvaliga bog'lash.

## Yopadigan BDD ssenariylar

```gherkin
F7-S1  Given yangi foydalanuvchi
       When  u ro'yxatdan o'tadi
       Then  rozilik matni ko'rsatiladi va qabul qilinmaguncha sessiya boshlanmaydi

F7-S2  Given A o'quvchining sessiyasi
       When  B uning ballini so'raydi, sessiyani tugatadi yoki unga xabar yozadi
       Then  so'rov rad etiladi va log qilinadi

F7-S3  Given sessiya tugagan
       When  unga yangi matn yoki audio yuboriladi
       Then  rad etiladi

F7-S4  Given WebSocket ruxsat etilmagan origin'dan ochilmoqda
       When  ulanish so'raladi
       Then  ulanish rad etiladi

F7-S5  Given bitta foydalanuvchi chegaradan ko'p so'rov yubormoqda
       When  chegara oshadi
       Then  so'rovlar vaqtincha rad etiladi va xabar chiqadi

F7-S6  Given o'quvchi ma'lumotini o'chirishni so'raydi
       When  o'chirish bajariladi
       Then  uning sessiyalari, xabarlari, ballari, feedback'i va audio fayllari qolmaydi

F7-S7  Given o'quvchi ballni noto'g'ri deb hisoblaydi
       When  "ball noto'g'ri" tugmasini bosadi
       Then  belgi sessiya id'si bilan saqlanadi

F7-S8  Given LLM yoki embedding xizmati javob bermaydi
       When  timeout o'tadi
       Then  o'quvchiga xabar chiqadi, sessiya davom etadi, xato log'da ko'rinadi

F7-S9  Given struggle klassifikatori xato beradi
       When  xabar ishlanadi
       Then  xato log qilinadi, "qiynalmayapti" deb jim o'tib ketilmaydi

F7-S10  Given sessiya xabar yoki token chegarasiga yetdi
        When  yangi xabar keladi
        Then  o'quvchiga sessiyani tugatish taklif qilinadi

F7-S11  Given production manzil
        When  /health so'raladi va baholash navbati ishlaydi
        Then  200 qaytadi va pg-boss production bazasi (Supabase) bilan ishlaydi

F7-S12  Given sizdan boshqa odam
        When  u deploy manzilida to'liq oqimdan o'tadi
        Then  ro'yxatdan o'tish, rozilik, ovozli sessiya, ball va feedback yordamisiz ishlaydi

F7-S13  Given baza Neon'dan Supabase'ga ko'chirilgan
        When  eval'lar, matnli va ovozli sessiya ishlaydi
        Then  natijalar Neon'dagi oxirgi o'lchov bilan bir xil, pg-boss va AudioStore (Supabase Storage) ishlaydi

F7-S14  Given ro'yxatdan o'tgan foydalanuvchi
        When  noto'g'ri parol bilan kiradi yoki token'siz WebSocket ochadi
        Then  kirish va ulanish rad etiladi
```

## TDD: avval yoziladigan testlar

- [ ] Kod yo'q: spec gate tasdig'i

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
