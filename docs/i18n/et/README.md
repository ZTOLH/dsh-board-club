[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Plokk

Avatud allikas, mida kasutatakse DeepSeek Harness (DSH) ja kattub shakri, Xiangqi (kina kõrvalt) ning Gomoku. Avage Plokk-vaatele ja mängige konfigeeritud DSH mõõdudega, annake tagasi, alusta uuesti ja soovita mängu arvestust.

## Eesmärgid

- Kogu liikme kohaselt kontrollitakse ja lõppkäigus; AI valib ainult õige liikmete vahel ja ei ole tõene andmeallikas
- Loobub aktiivseks toetuseks ja mõõdetud kogu, valitakse väikest kogu ja rakendatakse 90 s kutsutuse piir; näitab lühidaid ebaõnnestumise põhjusid
- Mängige kahel poolt, annake tagasi, alusta uuesti, säege liikme kirjeldus, arvestage mänge ja salvestage kuni 20 mängu brauseris
- Shakkimise alguse viitab CC0 Lichess Masters Opening Explorerist, 1 s timeoutiga, kohandatud ja tugevad vahetused
- Märgi kõver on normaalselt kogutud pinnal; ainult Ctrl/⌘+kõver suurendab (75%–150%). Xiangqi kasutab puu pinnat ja sisendatud punase ja valge kohustuse kujundite

## Kiire algus

Installeerimine npm-st:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Koodi loomine allikast:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kinnitused: `pnpm typecheck && pnpm test`.

## Nõuded

DeepSeek Harness põhjendatud kohale; Node.js ja pnpm arendamiseks.

## Märkused

- AI kasutatakse ainult õigustatud liikmete valiku ja õpetuse tõlgenduse loomiseks; klient võrdub kohalikus õigustatud-liikme loetelus enne mängimist.
- Säästetud mängud sisaldavad ainult mängu tüüpi, liikmeid, poole, tulemust ja aja – mitte võtmeid ega mängupõhiseid skandeerimisi.

## Litsents ja krediidid

GPL-3.0 või täpsustatud. Reguleerijad: chess.js (BSD-2-Clause), elephantops (GPL-3.0 või täpsustatud), @johnmorrisdotca/narabe (MIT); vaata THIRD-PARTY-NOTICES.md.

---

Täiendava teabe, ekraanilõpe ja täieliku dokumentaatsiooni saamiseks [Kinnakeelne lihtsustatud lugemine](../../../README.md)

