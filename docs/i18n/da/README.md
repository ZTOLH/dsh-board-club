[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

Alle detaljer, skærmbilleder og tekniske noter finder du i [Fuld kinesisk dokumentation](../../../README.md)

