# F5-1 Seed foydalanuvchi va config

Status: todo
Tugadi: -
Faza: Faza 5 ([plan](../plans/faza-5.md))
Entry point: Light
Asosiy gate: QA gates
Bog'liq: P-3

## Maqsad

Migratsiyada standart foydalanuvchi seed qilinadi; web WS manzili env'dan; mavzu App.tsx da qattiq yozilmaydi.

## Yopadigan BDD ssenariylar

```gherkin
F5-S7  Given baza toza, users jadvali bo'sh
       When  migratsiya yurgiziladi va server ishga tushadi
       Then  standart foydalanuvchi bor va sessiya xatosiz boshlanadi

F5-S8  Given WS manzili env orqali berilgan
       When  web build qilinadi
       Then  web o'sha manzilga ulanadi, localhost'ga emas
```

## TDD: avval yoziladigan testlar

- [ ] migratsiyadan keyin seed foydalanuvchi bor (Integratsiya)
- [ ] WS URL config'dan olinadi (Unit)

## Qabul qoidasi

- Yuqoridagi barcha testlar yashil.
- Prompt, graf yoki scoring'ga tegsa: baseline v1 ga nisbatan eval regressiyasi yo'q (holat bo'yicha o'qilgan).
- Kerak bo'lsa README va PROJECT_STATE.md yangilangan.
- DECISIONS.md da qisqa saboq.

## Qamrovdan tashqari

Auth (Faza 7).

## Gate log

| Gate | Qaror | Sabab |
| --- | --- | --- |
| | | |
