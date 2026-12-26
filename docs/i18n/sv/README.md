[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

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

Alla detaljer, skärmbilder och tekniska anteckningar finns i [Fullständig kinesisk dokumentation](../../../README.md)

