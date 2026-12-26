[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Stol Oʻyinlari Klubi

DeepSeek Harness (DSH) uchun ochiq manbali stol oʻyinlari mashq plagini: Shaxmat, Syanqi (Xitoy shaxmati) va Gomoku. Klubning yon panelini ochib sozlangan DSH modellari bilan oʻynash, yurishni ortga qaytarish, qayta boshlash va oʻyin tahlilini soʻrash mumkin.

## Asosiy xususiyatlar

- Mahalliy qoidalar dvigateli har bir yurish va yakuniy holatni tekshiradi; AI faqat qonuniy yurishlarni tanlaydi va hech qachon haqiqat manbai boʻlmaydi
- Faol provayder/model katalogini oʻqiydi, past fikrlash harakatini afzal koʻradi va har chaqiruvga 90 s cheklov qoʻyadi; qisqa xato sabablarini koʻrsatadi
- Ikki tomondan oʻynash, yurishni qaytarish, qayta boshlash, yurish yozuvini saqlash, oʻyinlarni tahlil qilish va brauzerda 20 oʻyingacha mahalliy saqlash
- CC0 Lichess Masters Opening Explorer dan shaxmat ochilishlari maʼlumotnomasi, 1 s vaqt chegarasi, kesh va jim zaxira bilan
- Taxta ustida sichqoncha gʻildiragi sahifani odatdagidek aylantiradi; faqat Ctrl/⌘+gʻildirak kattalashtiradi (75 %–150 %). Syanqi yogʻoch taxta va qizil/qora donalar bilan

## Tez boshlash

npm dan oʻrnating:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Manbadan ishlab chiqing:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tekshiruvlar: `pnpm typecheck && pnpm test`.

## Tizim talablari

Model sozlangan DeepSeek Harness Desktop; ishlab chiqish uchun Node.js va pnpm.

## Izohlar

- AI faqat qonuniy yurish tanlash va oʻqitish izohi berish uchun ishlatiladi; mijoz yurishni mahalliy qonuniy yurishlar roʻyxati bilan solishtiradi.
- Saqlangan oʻyinlarda faqat oʻyin turi, yurishlar, tomon, natija va vaqt belgisi bor — kalitlar yoki taxta tasvirlari yoʻq.

## Litsenziya va eʼtirof

GPL-3.0-or-later. Qoidalar dvigatellari: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); THIRD-PARTY-NOTICES.md ga qarang.

---

Batafsil maʼlumot, ekran tasvirlari va texnik izohlar uchun qarang [Toʻliq Xitoy hujjatlari](../../../README.md)

