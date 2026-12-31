[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Clwb Bwrdd DSH

Ategyn ymarfer gêm fwrdd ffynhonnell agored ar gyfer DeepSeek Harness (DSH) sy'n cwmpasu Gwyddbwyll, Xiangqi (gwyddbwyll Tsieineaidd) a Gomoku. Agorwch far ochr Clwb y Bwrdd i chwarae yn erbyn modelau DSH wedi'u ffurfweddu, dadwneud, ailgychwyn a gofyn am adolygiadau gêm.

## Mae'r nodweddion

- Mae injan rheolau lleol yn dilysu pob symudiad a chyflwr terfynol; mae'r AI yn dewis o symudiadau cyfreithiol yn unig ac nid yw byth yn ffynhonnell gwirionedd
- Yn darllen catalog y darparwr gweithredol/model, yn ffafrio'r ymdrech resymu isel ac yn gosod terfyn o 90 s fesul galwad; yn dangos rhesymau methiant cryno
- Chwarae fel y naill ochr, dadwneud, ailgychwyn, cadw nodiant symud, adolygu gemau ac arbed hyd at 20 gêm yn lleol yn y porwr
- Cyfeirnod agoriadol gwyddbwyll gan Archwiliwr Agoriadol Meistri CC0 Lichess gyda goramser 1 s, caching a thawel wrth gefn
- Olwyn y llygoden yn sgrolio'r dudalen fel arfer dros y bwrdd; dim ond chwyddo olwyn Ctrl/⌘+ (75%–150%). Mae Xiangqi yn defnyddio bwrdd pren a sprites darn coch/du wedi'u mewnosod

## Dechreuad cyflym

Gosod o npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Datblygu o'r ffynhonnell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Gwiriadau: `pnpm typecheck && pnpm test`.

## Gofynion

Bwrdd gwaith DeepSeek Harness gyda model wedi'i ffurfweddu; Node.js a pnpm i'w datblygu.

## Nodynnau

- Defnyddir AI yn unig i ddewis symudiadau cyfreithiol a chynhyrchu esboniadau addysgu; y cleient yn paru yn erbyn y rhestr symud cyfreithiol lleol cyn chwarae.
- Dim ond math gêm, symudiadau, ochr, canlyniad a stamp amser sy'n storio gemau sydd wedi'u cadw - dim allweddi na cipluniau bwrdd.

## Cyfarwydded & Credyd

GPL-3.0-neu-yn ddiweddarach. Peiriannau rheol: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); gwel TRYDYDD-PARTI-HYSBYSIADAU.md.

---

Am fwy o fanylion, lluniau sgrin a chyfrifydrwydd llawn, gweler y [Ystyr geiriau:](../../../README.md)

