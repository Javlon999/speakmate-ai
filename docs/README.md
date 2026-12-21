# SpeakMate docs: plan va ticketlar

Bu papka Faza 5–7 ni spec-driven usulda tugatish uchun. Ish tartibi: plan (spec) → BDD ssenariylar → TDD testlar → ticket → bitta SDLC Factory run.

## Tuzilma

```
docs/
  README.md              shu fayl: qoidalar va umumiy holat
  plans/
    faza-0-poydevor.md   TDD boshlanishidan oldingi ish
    faza-5.md            progress va UI
    faza-6.md            ovoz
    faza-7.md            auth, deploy, pilot
  tickets/
    P-1 ... F7-8         har ticket alohida fayl
```

## Status qoidasi

Har plan va ticket faylining boshida `Status:` qatori bor:

| Status | Ma'nosi |
| --- | --- |
| `todo` | Boshlanmagan |
| `in-progress` | Factory run boshlangan |
| `blocked` | Qaror yoki boshqa ticket kutilmoqda (sababi yoziladi) |
| `done` | Barcha testlar yashil, gate'lar o'tgan, commit yozilgan |

Ticket tugaganda:

1. `Status: done` qiling, `Tugadi:` qatoriga sana va commit hash yozing.
2. Ticketdagi test belgilarini `[x]` qiling.
3. Faza planidagi ticket jadvalida statusni yangilang.
4. BDD yoki TDD ish davomida o'zgargan bo'lsa, avval planni yangilang, keyin ticketni (plan har doim haqiqat manbai).
5. DECISIONS.md ga bitta qisqa saboq yozing.

Faza `done` bo'ladi, qachonki uning barcha ticketlari `done` va Definition of Done bajarilgan bo'lsa.

## Ishlash qoidalari

- Spec yozilmaguncha kod yozilmaydi; gate'da har qaror sababi bilan.
- Test avval yoziladi (qizil), keyin kod (yashil).
- Tekshirilmagan kod shunday deb belgilanadi; qilinmagan ish qilingan deyilmaydi.
- Eval jami raqamdan emas, holat va qismlar bo'yicha o'qiladi; har o'zgarish baseline v1 bilan solishtiriladi.
- Qabul qoidasi natijadan oldin yoziladi; prompt bitta holatga moslanmaydi (3+ takrorlansa, qoida).
- Ball LLM'dan emas, kod rubrikasidan (rubric.ts).
- Auth, foydalanuvchi ma'lumoti va xavfsizlik ticketlari har doim Standard entry point.

## Umumiy holat

| Faza | Plan | Ticketlar | Status |
| --- | --- | --- | --- |
| Poydevor | [faza-0-poydevor.md](plans/faza-0-poydevor.md) | P-1, P-2, P-3 | todo |
| Faza 5 | [faza-5.md](plans/faza-5.md) | F5-1 … F5-5 | todo |
| Faza 6 | [faza-6.md](plans/faza-6.md) | F6-1 … F6-6 | todo |
| Faza 7 | [faza-7.md](plans/faza-7.md) | F7-1 … F7-8 | todo |

## Bajarilish tartibi

1. Poydevor: P-1, P-2, P-3 (P-2 hech qanday kod o'zgarishidan oldin).
2. Faza 5: F5-1 → F5-2 → F5-3, F5-4, F5-5.
3. Faza 6: F6-1 (spec gate) → F6-2, F6-3 → F6-4, F6-5, F6-6.
4. Faza 7: F7-1 (spec gate) → F7-2, F7-5 → F7-3, F7-4, F7-6 → F7-7 → F7-8.

F7-2 va F7-3 Faza 6 bilan parallel borishi mumkin. Begona odam faqat ular `done` bo'lgach kiradi.

## Qabul qilingan qarorlar

| Sana | Qaror |
| --- | --- |
| 2026-12-21 | Ticketlar va planlar repodagi `docs/` papkasida; ticket tugasa `done` |
| 2026-12-21 | Scratch va .bak fayllar, Qdrant va Redis o'chiriladi (P-1) |
| 2026-12-21 | Auth usuli: email (Faza 7) |
| 2026-12-21 | Hozirgi Neon baza test uchun; production uchun yangi Supabase loyihasi (Postgres + pgvector + Storage) ochiladi (F7-7) |
| 2026-12-21 | Xom audio bazaga yozilmaydi: `AudioStore` adapteri orqali dev'da lokal papkaga, production'da Supabase Storage'ga; bazada faqat fayl yo'li va metadata (Faza 6) |

## Ochiq savollar

- [ ] ROADMAP.md va PROJECT_STATE.md boshqa kompyuterdami? Bo'lmasa, P-1 ularni koddan tiklaydi.
- [ ] Baseline uchun eval'larni yurgizamizmi (~100 API chaqiruv)? Tavsiya: ha (P-2).
- [ ] Faza 6: qaysi speech-to-text va text-to-speech xizmati?
- [ ] Faza 6: audio qancha saqlanadi? Tavsiya: 30 kun, keyin avtomatik o'chiriladi.
- [ ] Faza 7: email auth parol bilanmi yoki magic link (emailga kirish havolasi)? Deploy joyi qayer?
