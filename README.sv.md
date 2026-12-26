[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · **Svenska** · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Brädspelsklubb

Ett öppen källkod-plugin för brädspelsträning i DeepSeek Harness (DSH): schack, xiangqi (kinesiskt schack) och gomoku. Öppna sidopanelen Brädspelsklubb för att spela mot konfigurerade DSH-modeller, ångra drag, börja om och begära partianalys.

## Huvudfunktioner

- Lokal regelmotor validerar varje drag och sluttillstånd; AI väljer endast lagliga drag och är aldrig sanningens källa
- Läser aktiv leverantörs-/modellkatalog, föredrar låg resoneringsnivå och tillämpar 90 s gräns per anrop; visar korta felorsaker
- Spela på båda sidor, ångra, starta om, spara dragnotation, analysera partier och lagra upp till 20 partier lokalt i webbläsaren
- Schacköppningsreferens från CC0 Lichess Masters Opening Explorer med 1 s timeout, cache och tyst reservlösning
- Musxhjulet rullar normalt över brädet; endast Ctrl/⌘+hjul zoomar (75 %–150 %). Xiangqi använder träbräde och inbäddade röda/svarta pjäser

## Snabbstart

Installera från npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Utveckla från källkod:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroller: `pnpm typecheck && pnpm test`.

## Systemkrav

DeepSeek Harness Desktop med konfigurerad modell; Node.js och pnpm för utveckling.

## Anteckningar

- AI används endast för att välja lagliga drag och ge pedagogiska förklaringar; klienten matchar draget mot den lokala listan över lagliga drag.
- Sparade partier innehåller endast speltyp, drag, sida, resultat och tidsstämpel — inga nycklar eller brädesbilder.

## Licens och erkännanden

GPL-3.0-or-later. Regelmotorer: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); se THIRD-PARTY-NOTICES.md.

---

Alla detaljer, skärmbilder och tekniska anteckningar finns i [Fullständig kinesisk dokumentation](README.md)

