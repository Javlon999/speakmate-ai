# Faza 6: ovoz

Status: todo
Yangilangan: 2026-12-21

## Maqsad

O'quvchi gapiradi, tutor eshitadi va inglizcha javobni ovozda qaytaradi, sessiya oxirida ball va feedback matnli sessiyadagidek keladi.

## Hozirgi holat

Audit (21.12.2026): faqat STT/TTS interfeyslari va mock'lar bor (src/adapters); `audio` xabar turi protokolda bor, lekin index.ts uni ishlamaydi va "JSON error" qaytaradi.

## Spec qarorlari

Spec gate'da tasdiqlanadi. `___` bo'lgan joylar ochiq.

- Push-to-talk (doimiy tinglash emas).
- Speech-to-text xizmati: F6-1 da sinov bilan tanlanadi. Nomzodlar: OpenAI gpt-transcribe (OpenAI kaliti embedding uchun allaqachon bor; eski gpt-4o-transcribe deprecated, ishlatilmaydi), Deepgram Nova-3, ElevenLabs Scribe v2. Mezonlar: o'quvchi xatosini tuzatmasdan yozishi (eng muhim), o'zbekcha aksentli inglizchada xatolar soni, kechikish, narx
- Text-to-speech xizmati: Azure Neural (qaror 21.12) (inglizcha ovozlar va o'zbekcha uz-UZ Madina, Sardor ovozlari bitta xizmatda). OpenAI gpt-4o-mini-tts deprecated deb belgilangan, ishlatilmaydi
- Audio formati va eng uzun yozuv: ___
- Javob kechikishi byudjeti: ___
- Xom audio (o'quvchi ovozi yozilgan fayl): bazaga yozilmaydi. `AudioStore` adapteri: Faza 6 da lokal papka (`.gitignore` da); Supabase Storage adapteri F7-2 da, ko'chish bilan qo'shiladi. Bazada faqat fayl yo'li, davomiylik va sana. Transkript har doim bazada.
- Audio saqlash muddati: 30 kun, keyin avtomatik o'chiriladi
- Rozilik matni audio yozib saqlanishini alohida aytadi (Faza 7, F7-4)
- O'zbekcha coach: ovozda yoki ekranda matn: ___

## BDD ssenariylar

```gherkin
F6-S1  Given mikrofon ruxsati berilgan
       When  o'quvchi tugmani bosib gapiradi va qo'yib yuboradi
       Then  transkript chatda ko'rinadi va tutor javobi keladi

F6-S2  Given tutor inglizcha javob berdi
       When  javob tayyor bo'ladi
       Then  u ovozda o'ynaladi; o'zbekcha coach izohi spec qaroriga ko'ra chiqadi

F6-S3  Given mikrofon ruxsati rad etilgan
       When  o'quvchi gapirmoqchi bo'ladi
       Then  aniq o'zbekcha xabar chiqadi va matn bilan davom etish mumkin

F6-S4  Given yozuv bo'sh yoki juda qisqa
       When  u yuboriladi
       Then  "eshitilmadi, qayta urinib ko'ring" chiqadi va grafga hech narsa yuborilmaydi

F6-S5  Given yozuv ruxsat etilgan uzunlikdan uzun
       When  u yuboriladi
       Then  server uni rad etadi yoki spec'dagidek kesadi

F6-S6  Given speech-to-text xizmati xato beradi yoki javob bermaydi
       When  audio yuborilgan
       Then  timeout'dan keyin xabar chiqadi, sessiya buzilmaydi, xato log qilinadi

F6-S7  Given ovozli sessiya tugadi
       When  baholash ishlaydi
       Then  ball va o'zbekcha feedback keladi, transkriptdagi tinish belgisi yo'qligi baholashni buzmaydi

F6-S8  Given o'quvchi ovozli xabar yubordi
       When  sessiya saqlanadi
       Then  audio fayl AudioStore'da, bazada faqat uning yo'li va metadata, transkript bazada

F6-S10  Given o'quvchi "he go to school yesterday" deb gapiradi
        When  transkript olinadi
        Then  transkriptda xato saqlanadi ("he go"), STT uni "he went" ga tuzatmaydi

F6-S9  Given audio saqlash muddati o'tgan
       When  tozalash ishi ishlaydi
       Then  eski audio fayllar o'chiriladi, transkriptlar qoladi
```

## TDD testlar

| Ssenariy | Test | Tur |
| --- | --- | --- |
| F6-S1, S4, S5 | `audio` xabari sxemasi (zod): format, bo'sh, o'lcham chegarasi | Unit |
| F6-S1 | audio handler: STT mock transkript qaytaradi, graf o'sha matn bilan chaqiriladi | Integratsiya |
| F6-S6 | STT adapteri: timeout va xato xaritasi | Unit |
| F6-S1, S2 | STT va TTS adapterlari interfeys shartnomasiga mos (mock va haqiqiy bir xil test bilan) | Unit (contract) |
| F6-S3 | Yozuvchi holat mashinasi: ruxsat yo'q, yozilmoqda, yuborildi, xato | Unit (web) |
| F6-S7 | Tinish belgisiz transkriptlar uchun 5+ yangi eval holati | Eval |
| F6-S1, S2 | Haqiqiy mikrofon bilan 5 sessiya; STT xatolari yozib boriladi | Feature verification |
| F6-S8 | AudioStore shartnoma testi (lokal adapter; Supabase adapteri F7-2 da shu testdan o'tadi); bazada audio bayt yo'q, faqat yo'l | Unit (contract) + integratsiya |
| F6-S9 | muddati o'tgan audio tozalanadi | Integratsiya |
| F6-S10 | STT sinov to'plami: 10–15 yozuv ataylab qilingan xatolar bilan; har nomzod uchun saqlangan xatolar soni | Eval |

## Ticketlar

| Ticket | Yopadi | Entry point | Asosiy gate | Status |
| --- | --- | --- | --- | --- |
| [F6-1](../tickets/F6-1-ovoz-spec.md) Ovoz spec'i va qarorlari | S1, S2, S3, S4, S5, S6, S7, S8, S9, S10 | Standard | Spec gate | todo |
| [F6-2](../tickets/F6-2-audio-protokol.md) Audio protokol va server handler | S1, S4, S5, S8, S9 | Standard | Code review | todo |
| [F6-3](../tickets/F6-3-stt-adapter.md) Haqiqiy speech-to-text adapteri | S1, S6, S10 | Standard | Plan gate: timeout va xarajat | todo |
| [F6-4](../tickets/F6-4-push-to-talk-ui.md) Push-to-talk UI | S1, S3 | Light | Feature verification | todo |
| [F6-5](../tickets/F6-5-tts.md) Text-to-speech va o'ynatish | S2 | Light | Feature verification | todo |
| [F6-6](../tickets/F6-6-ovoz-eval.md) Ovozli eval holatlari | S7 | Light | QA gates: baseline bilan solishtirish | todo |

## Definition of Done

F6-S1…S10 yashil; o'zingizning 5 ta ovozli sessiyangiz oxirigacha yetgan; matnli eval'larda regressiya yo'q; 10 daqiqalik ovozli sessiya narxi o'lchangan va DECISIONS.md da.

## O'zgarishlar tarixi

- 2026-12-21: birinchi versiya.
