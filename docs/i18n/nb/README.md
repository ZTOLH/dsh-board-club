[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

Alle detaljer, skjermbilder og tekniske notater finner du i [Fullstendig kinesisk dokumentasjon](../../../README.md)

