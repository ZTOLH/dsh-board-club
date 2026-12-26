[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · **Dansk** · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Brætspilsklub

Et open-source plugin til brætspilstræning i DeepSeek Harness (DSH): skak, xiangqi (kinesisk skak) og gomoku. Åbn sidepanelet Brætspilsklub for at spille mod konfigurerede DSH-modeller, fortryde træk, starte forfra og få partianalyse.

## Hovedfunktioner

- Lokal regelmotor validerer hvert træk og sluttilstand; AI vælger kun lovlige træk og er aldrig sandhedskilden
- Læser aktiv udbyder-/modelliste, foretrækker lav ræsonneringsindsats og anvender 90 s grænse pr. kald; viser korte fejlårsager
- Spil på begge sider, fortryd, genstart, gem træknotation, analyser partier og lagre op til 20 partier lokalt i browseren
- Skakåbningsreference fra CC0 Lichess Masters Opening Explorer med 1 s timeout, cache og stille reserve
- Musen rulle ruller normalt siden hen over brættet; kun Ctrl/⌘+hjul zoomer (75 %–150 %). Xiangqi bruger træbræt og indlejrede røde/sorte brikker

## Hurtig start

Installér fra npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Udvikl fra kildekode:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroller: `pnpm typecheck && pnpm test`.

## Systemkrav

DeepSeek Harness Desktop med konfigureret model; Node.js og pnpm til udvikling.

## Noter

- AI bruges kun til at vælge lovlige træk og give undervisende forklaringer; klienten matcher trækket mod den lokale liste over lovlige træk.
- Gemte partier indeholder kun spiltype, træk, side, resultat og tidsstempel — ingen nøgler eller brætbilleder.

## Licens og kreditering

GPL-3.0-or-later. Regelmotorer: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); se THIRD-PARTY-NOTICES.md.

---

Alle detaljer, skærmbilleder og tekniske noter finder du i [Fuld kinesisk dokumentation](README.md)

