# Faza 7: auth, deploy va pilot

Status: todo
Yangilangan: 2026-12-21

## Maqsad

Begona o'quvchi deploy qilingan manzilda xavfsiz ro'yxatdan o'tadi, rozilik beradi va faqat o'z ma'lumotini ko'radi; tizim nosozlikni yashirmaydi va xarajat cheklangan.

## Hozirgi holat

Audit (21.12.2026): auth yo'q, har socket users jadvalidagi birinchi qatorni oladi; sessiya UUID'sini bilgan odam ballni o'qiy yoki sessiyani tugata oladi; session.end va text egalikni tekshirmaydi; WebSocket'da origin tekshiruvi va rate limit yo'q; LLM chaqiruvlarida timeout yo'q; klassifikator xatoni yutib "qiynalmayapti" qaytaradi; tarix cheklanmagan, foydalanuvchi kvotasi yo'q.

## Spec qarorlari

Spec gate'da tasdiqlanadi. `___` bo'lgan joylar ochiq.

- Auth usuli: email. Parol yoki magic link: ___
- Deploy joyi: ___
- Production baza: yangi Supabase loyihasi (Postgres + pgvector + Storage); hozirgi Neon test uchun qoladi. pg-boss Supabase pooler bilan qaysi ulanish rejimida ishlashi tekshiriladi
- O'zbekcha rozilik matni (audio ham): ___
- Ma'lumotni o'chirish qamrovi: sessiyalar, xabarlar, ballar, feedback, flag'lar va Storage'dagi audio fayllar
- Rate limit va sessiya chegarasi qiymatlari: ___
- LLM va embedding timeout qiymatlari: ___

## BDD ssenariylar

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
```

## TDD testlar

| Ssenariy | Test | Tur |
| --- | --- | --- |
| F7-S1 | rozilik bo'lmaguncha session.start rad etiladi | Integratsiya |
| F7-S2, S3 | egalik guard'i: har route va har WS xabar turi uchun (score, end, text, audio, history) | Unit + integratsiya |
| F7-S4 | origin tekshiruvi | Unit |
| F7-S5, S10 | rate limiter va sessiya chegarasi | Unit |
| F7-S6 | o'chirish kaskadi haqiqiy Postgres'da va AudioStore'da | Integratsiya |
| F7-S7 | flag yozuvi va API | Integratsiya |
| F7-S8, S9 | timeout o'rami va xato logi (LLM mock kechikadi yoki xato beradi) | Unit |
| F7-S11, S12 | deploy manzilida oqim | Feature verification |

## Ticketlar

| Ticket | Yopadi | Entry point | Asosiy gate | Status |
| --- | --- | --- | --- | --- |
| [F7-1](../tickets/F7-1-auth-pilot-spec.md) Auth va pilot spec'i | S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12 | Standard | Spec gate | todo |
| [F7-2](../tickets/F7-2-auth-egalik.md) Auth va sessiya egaligi | S2, S3 | Standard | Code review (security lens) | todo |
| [F7-3](../tickets/F7-3-origin-limit.md) Origin, rate limit, sessiya chegarasi | S4, S5, S10 | Standard | Code review (security lens) | todo |
| [F7-4](../tickets/F7-4-rozilik-ochirish.md) Rozilik va ma'lumotni o'chirish | S1, S6 | Standard | Spec gate va integratsiya testlari | todo |
| [F7-5](../tickets/F7-5-timeout-xatolar.md) Timeout va jim xatolarni yo'qotish | S8, S9 | Standard | QA gates | todo |
| [F7-6](../tickets/F7-6-ball-notogri.md) "Ball noto'g'ri" tugmasi | S7 | Light | Feature verification | todo |
| [F7-7](../tickets/F7-7-deploy.md) Deploy, pooler, production config | S11 | Standard | Feature verification production'da | todo |
| [F7-8](../tickets/F7-8-pilot-sinovi.md) Pilot sinovi | S12 | Light | Feature verification | todo |

## Definition of Done

F7-S1…S12 yashil; xavfsizlik ssenariylari (S2–S5) avtomatik testlarda; begona odam yordamisiz to'liq oqimdan o'tgan; shundan keyingina haqiqiy pilot o'quvchilari taklif qilinadi.

## O'zgarishlar tarixi

- 2026-12-21: birinchi versiya.
