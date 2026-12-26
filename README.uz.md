[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · **Oʻzbekcha** · [繁體中文](README.zh-TW.md)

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

Batafsil maʼlumot, ekran tasvirlari va texnik izohlar uchun qarang [Toʻliq Xitoy hujjatlari](README.md)

