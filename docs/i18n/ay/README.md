[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Dirección DSH

Mä Open-source Plugin de práctica de juegos de mesa para DeepSeek Harness (DSH) ukamp Chess, Xiangqi (ajllaña chino) ukat Gomoku.

## Características

- Motor de reglas locales ukax sapa unxtasiw ukat terminal estado ukaruw chiqachayi; IA ukax mäkix legal uka unxtasiwinak taypit ajllisiwa, janiw kunapachas chiqa kankañan jutatapäkiti
- Qilqiri/mä modelo catalogon ullart'i, juk'a amuyt'aw lurañak munaraki, ukatx 90 s sapa jawsañanakamp apnaqi; pantjasïwinakat mä juk'a qhanañchäwi
- Maysatx anat'am, jan walt'ayamti, wasitamp qalltam, janiw nayrar sarkätati, anatañanak uñakipam ukat 20 anatäwinakatx imapxama
- Referencia de apertura de ajedrez del Explorador de Aperturas de Lichess Masters CC0 con 1 s tiempo muerto, almacenamiento en caché y respaldo silencioso
- Ratox mä tarjeta uksanw uñakipi; Ctrl/ ⁇ +ruda ukakiw juk'aptayi (75%-150%). Xiangqi ukax mä tabla madera ukat ch'iyar wila piezas satak ukanakaw apnaqasi

## Inicio Rápido

Npm uksatpachx instali:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Qhipata sartayaña:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Uñakipawi: `pnpm typecheck && pnpm test`.

## Requerimientos

DeepSeek Harness desktop ukamp mä modelo wakicht'ata; Node.js ukat pnpm ukamp sartayañataki.

## Nota

- AI ukax movimientos legales uk ajlliñataki ukatx explicaciones de enseñanza ukanak lurañatakiw apnaqata; anatt'irix listas locales de movimientos legalas ukanakampiw anatki.
- Jark'at anatañanakax anatañ kasta, sarnaqawinaka, chikanchaña, tukuyawi ukat pacha chimpuw imasi ⁇ janiw kunkanakas jan ukax tabla jamuqanakas imasi.

## Licencia & Créditos

GPL-3.0-or-later. Rules engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); THIRD-PARTY-NOTICES.md uñxatt'ama.

---

Jaqenak jan walt'äwinx, pantallas ukat documentación completat uñjirïta. [Chino simplificado README](../../../README.md)

