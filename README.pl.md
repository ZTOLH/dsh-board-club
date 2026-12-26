[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · **Polski** · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Klub Gier Planszowych

Otwarte oprogramowanie wtyczki do treningu gier planszowych dla DeepSeek Harness (DSH): szachy, xiangqi (chińskie szachy) i gomoku. Otwórz panel Klub Gier Planszowych, aby grać ze skonfigurowanymi modelami DSH, cofać ruchy, zaczynać od nowa i analizować partie.

## Główne funkcje

- Lokalny silnik reguł weryfikuje każdy ruch i stan końcowy; AI wybiera wyłącznie legalne ruchy i nigdy nie jest źródłem prawdy
- Odczytuje aktywny katalog dostawców/modeli, preferuje niski poziom rozumowania i stosuje limit 90 s na wywołanie; pokazuje zwięzłe powody błędów
- Gra po obu stronach, cofanie, restart, zapis notacji, analiza partii i lokalne zapisywanie do 20 partii w przeglądarce
- Odniesienie do debiutów szachowych z CC0 Lichess Masters Opening Explorer z limitem 1 s, pamięcią podręczną i cichym fallbackiem
- Kółko myszy normalnie przewija stronę nad planszą; tylko Ctrl/⌘+kółko przybliża (75%–150%). Xiangqi używa drewnianej planszy i wbudowanych grafik bierek czerwonych/czarnych

## Szybki start

Instalacja z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Rozwój ze źródeł:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sprawdzenia: `pnpm typecheck && pnpm test`.

## Wymagania systemowe

DeepSeek Harness Desktop ze skonfigurowanym modelem; Node.js i pnpm do rozwoju.

## Uwagi

- AI służy wyłącznie do wyboru legalnych ruchów i generowania wyjaśnień dydaktycznych; klient porównuje ruch z lokalną listą legalnych ruchów.
- Zapisane partie zawierają tylko typ gry, ruchy, stronę, wynik i znacznik czasu — bez kluczy ani migawek planszy.

## Licencja i autorstwo

GPL-3.0-or-later. Silniki reguł: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); zob. THIRD-PARTY-NOTICES.md.

---

Szczegóły, zrzuty ekranu i uwagi techniczne znajdziesz w [Pełna dokumentacja po chińsku](README.md)

