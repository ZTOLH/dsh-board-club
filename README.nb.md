[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · **Norsk bokmål** · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

# DSH Brettspillklubb

Et åpen kildekode-plugin for brettspilltrening i DeepSeek Harness (DSH): sjakk, xiangqi (kinesisk sjakk) og gomoku. Åpne sidepanelet Brettspillklubb for å spille mot konfigurerte DSH-modeller, angre trekk, starte på nytt og be om partianalyse.

## Hovedfunksjoner

- Lokal regelmotor validerer hvert trekk og sluttilstand; AI velger kun lovlige trekk og er aldri sannhetskilden
- Leser aktiv leverandør-/modellkatalog, foretrekker lav resonneringsinnsats og bruker 90 s grense per kall; viser korte feilårsaker
- Spill på begge sider, angre, start på nytt, behold trekknotasjon, analyser partier og lagre opptil 20 partier lokalt i nettleseren
- Sjakkåpningsreferanse fra CC0 Lichess Masters Opening Explorer med 1 s timeout, hurtiglager og stille reserve
- Musehjulet ruller normalt siden over brettet; bare Ctrl/⌘+hjul zoomer (75 %–150 %). Xiangqi bruker trebrett og innebygde røde/svarte brikker

## Hurtigstart

Installer fra npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Utvikl fra kildekode:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroller: `pnpm typecheck && pnpm test`.

## Systemkrav

DeepSeek Harness Desktop med konfigurert modell; Node.js og pnpm for utvikling.

## Merknader

- AI brukes bare til å velge lovlige trekk og gi pedagogiske forklaringer; klienten sjekker trekket mot den lokale listen over lovlige trekk.
- Lagrede partier inneholder kun spilltype, trekk, side, resultat og tidsstempel — ingen nøkler eller brettbilder.

## Lisens og kredittering

GPL-3.0-or-later. Regelmotorer: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); se THIRD-PARTY-NOTICES.md.

---

Alle detaljer, skjermbilder og tekniske notater finner du i [Fullstendig kinesisk dokumentasjon](README.md)

