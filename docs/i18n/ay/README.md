[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Dirección DSH

DeepSeek Harness (DSH) uka wakichata anatañ yant'añataki mä plug-in de código abierto ukana, ukax ajedrez, Xiangqi (ajedrez chino) ukatx Gomoku ukanakanwa.

## Características

- Motor de reglas locales ukax sapa movimiento ukat estado terminal ukanakarux uñt'ayi; IA ukax movimientos legales ukakiw ajlli, janiw kunapachas chiqpach yatiyawinakas utjkiti
- Qilqiri/mä modelo cataloguxa uñakipatawa, juk'a amuyt'awinakarakiw munasi, ukatx 90 s sapa jawsañanakaruw apnaqi; pantjasïwipatak mä suma qhanañchäw uñacht'ayi
- Maysatx anatt'am, kutkatam, wasitamp qalltam, anatäwinakax uñakipt'askakim ukatx 20 anatañanakarakiw imtaxa.
- Referencia de apertura de ajedrez CC0 Lichess Masters Opening Explorer 1 s timeout, caching ukatx silent fallback ukampi
- Ruto ruedax pajina uksanwa qillqt'i; Ctrl/ ⁇ +rued zooms (75%-150%). Xiangqi ukax mä tabla de madera ukat ch'iyar wila piezas sat uñtasitanakamp apnaqata

## Inicio Rápido

Npm uksat wakichata:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Jamuqa:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Uñakipawi: `pnpm typecheck && pnpm test`.

## Requerimientos

DeepSeek Harness desktop ukamp mä modelo configuratampi; Node.js ukat pnpm ukamp sartayañataki.

## Nota

- AI ukax movimientos legales uk ajlliñataki ukatx explicaciones de enseñanza ukanak lurañatakiw apnaqata; clientex listas locales de movimiento legal ukanakampiw anataski.
- Jark'ayat anatäwinakax anatañ kasta, sarnaqawinaka, chikancht'asiña, tukuyawi ukat pacha chimpuw imaña ⁇ janiw kuna k'achacht'awinakas jan ukax tabla jamuqanakas imañäkiti.

## Licencia & Créditos

GPL-3.0-or-later. Rules engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); THIRD-PARTY-NOTICES.md uñxatt'ama.

---

Jaqenak jan walt'äwinx, pantallas ukat documentación completat uñjirïta. [Chino simplificado README](../../../README.md)

