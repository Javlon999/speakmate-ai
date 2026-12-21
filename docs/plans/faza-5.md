# Faza 5: progress va UI

Status: todo
Yangilangan: 2026-12-21

## Maqsad

O'quvchi o'z tarixini, ball trendini, zaif mavzularini va mashq tavsiyasini ko'radi, tutor esa o'quvchining haqiqiy maqsad darajasi bilan ishlaydi.

## Hozirgi holat

Audit va kontekst hisoboti (21.12.2026): `/users` va `/users/:id/sessions` API bor; web'da faqat App.tsx, useChat.ts va ScoreCard.tsx bor, History.tsx repoda yo'q (F5-3 da yangidan yoziladi); `scores` jadvalida `rubric_version` ustuni allaqachon bor; har turda to'liq tarix yuboriladi; daraja "B1" (index.ts) va mavzu "weekend" (App.tsx) qattiq yozilgan; WS manzili localhost; users jadvali bo'sh bo'lsa sessiya boshlanishi yiqiladi.

## Spec qarorlari

Spec gate'da tasdiqlanadi. `___` bo'lgan joylar ochiq.

- Trend oxirgi N ta baholangan sessiyadan olinadi (N shu yerda belgilanadi: ___).
- Daraja yagona manbadan: `users.target_level`.
- Zaif mavzular evidence'dagi xato turlaridan, `practise-map` orqali.
- Faza 7 gacha foydalanuvchi UI'da tanlanadi; egalik tekshiruvi Faza 7 da.
- Kesh birinchi versiyaga kiradi: Anthropic prompt caching (o'zgarmas system prompt'lar boshida, o'zgaruvchan qism oxirida), embedding keshi, tarix oynasi, har LLM chaqiruvining token logi. Prompt caching uchun model bo'yicha minimal uzunlik bor, F5-6 plan gate'ida tekshiriladi

## BDD ssenariylar

```gherkin
F5-S1  Given o'quvchida 3 ta tugagan sessiya bor
       When  u "Tarix" ni ochadi
       Then  3 sessiya sana va ballari bilan, eng yangisi birinchi ko'rinadi

F5-S2  Given o'quvchida hali sessiya yo'q
       When  u "Tarix" ni ochadi
       Then  "Hali sessiya yo'q" xabari chiqadi, xato emas

F5-S3  Given sessiya tugagan, lekin baholash hali tugamagan
       When  tarix ochiladi
       Then  o'sha sessiya "baholanmoqda" holatida ko'rinadi

F5-S4  Given o'quvchida 5 ta baholangan sessiya bor
       When  trend ko'rinishi ochiladi
       Then  Fluency, Grammar va Vocabulary uchun alohida trend chiziladi

F5-S5  Given oxirgi sessiyalarda bir xato turi eng ko'p takrorlangan
       When  zaif mavzular ochiladi
       Then  u ro'yxatda birinchi turadi va unga mos mashq tavsiyasi o'zbekcha ko'rsatiladi

F5-S6  Given foydalanuvchining target_level qiymati A2
       When  yangi sessiya boshlanadi
       Then  tutor va graf A2 bilan ishlaydi, "B1" emas

F5-S7  Given baza toza, users jadvali bo'sh
       When  migratsiya yurgiziladi va server ishga tushadi
       Then  standart foydalanuvchi bor va sessiya xatosiz boshlanadi

F5-S8  Given WS manzili env orqali berilgan
       When  web build qilinadi
       Then  web o'sha manzilga ulanadi, localhost'ga emas

F5-S9  Given bir sessiyada tutor ikkinchi marta chaqiriladi
       When  so'rov yuboriladi
       Then  o'zgarmas system prompt keshdan o'qiladi va logda cache read tokenlari 0 dan katta

F5-S10  Given sessiya tugadi
        When  token logi ko'riladi
        Then  har LLM chaqiruvi uchun input, cache read, cache write va output tokenlari hamda sessiya narxi bor

F5-S11  Given bir xil retrieval so'rovi ikkinchi marta keladi
        When  embedding kerak bo'ladi
        Then  embedding keshdan olinadi, OpenAI qayta chaqirilmaydi

F5-S12  Given sessiyada tarix oynasidan ko'p xabar bor
        When  tutor chaqiriladi
        Then  modelga faqat oxirgi N ta xabar yuboriladi (N spec'da)
```

## TDD testlar

| Ssenariy | Test | Tur |
| --- | --- | --- |
| F5-S1, S2, S3 | history route: tartib, bo'sh ro'yxat, scores yo'q holati | Integratsiya |
| F5-S1, S2 | History komponenti: ro'yxat va bo'sh holat | Unit (React Testing Library) |
| F5-S4 | trend agregatsiyasi (o'lchov bo'yicha, oxirgi N) | Unit + integratsiya (SQL) |
| F5-S5 | weakTopics(evidence[]) tartibi va practise-map bog'lanishi | Unit |
| F5-S6 | daraja manbasi: session.start va graf bir xil qiymat oladi | Unit + eval regressiyasi |
| F5-S7 | migratsiyadan keyin seed foydalanuvchi | Integratsiya |
| F5-S8 | config'dan WS URL | Unit |
| F5-S9 | prompt tuzilishi: o'zgarmas qism boshida va cache_control bilan (LLM mock so'rovni tekshiradi) | Unit |
| F5-S10 | token logi yozuvi va sessiya narxi hisobi | Unit + integratsiya |
| F5-S11 | embedding keshi: bir xil matn ikkinchi marta chaqirilmaydi | Unit |
| F5-S12 | tarix oynasi | Unit |
| F5-S9, S10 | bir xil skriptli sessiya keshsiz va kesh bilan: token va narx solishtiriladi; eval regressiyasi yo'q | Eval |

## Ticketlar

| Ticket | Yopadi | Entry point | Asosiy gate | Status |
| --- | --- | --- | --- | --- |
| [F5-1](../tickets/F5-1-seed-va-config.md) Seed foydalanuvchi va config | S7, S8 | Light | QA gates | todo |
| [F5-2](../tickets/F5-2-maqsad-daraja.md) Maqsad daraja yagona manbadan | S6 | Light | Code review va eval regressiyasi | todo |
| [F5-3](../tickets/F5-3-tarix-korinishi.md) Web'da tarix ko'rinishi | S1, S2, S3 | Light | Feature verification | todo |
| [F5-4](../tickets/F5-4-ball-trendi.md) Ball trendi | S4 | Light | Plan gate: trend formulasi | todo |
| [F5-5](../tickets/F5-5-zaif-mavzular.md) Zaif mavzular va mashq tavsiyasi | S5 | Light | Feature verification | todo |
| [F5-6](../tickets/F5-6-kesh-va-token.md) Kesh va token nazorati | S9, S10, S11, S12 | Standard | Plan gate: prompt tuzilishi va o'lchov usuli | todo |

## Definition of Done

F5-S1…S12 yashil; struggle va scoring eval'larida baseline v1 ga nisbatan regressiya yo'q; kesh bilan sessiya narxi keshsiz holatdan past va DECISIONS.md da; ROADMAP va PROJECT_STATE da Faza 5 `done`.

## O'zgarishlar tarixi

- 2026-12-21: birinchi versiya.
