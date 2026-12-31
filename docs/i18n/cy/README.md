[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Clwb Bwrdd DSH

Plugin ymarfer gêm bwrdd ffynhonnell agored ar gyfer DeepSeek Harness (DSH) sy'n cwmpasu Chess, Xiangqi (chach Tsieineaidd) a Gomoku. Agorwch bar ochr y Clwb Bwrdd i chwarae yn erbyn modelau DSH wedi'u ffurfweddu, gwrthod, ailgychwyn a gofyn am adolygiadau gêm.

## Mae'r nodweddion

- Mae'r peiriant rheolau lleol yn dilysu pob symudiad a chyflwr terfynol; mae'r AI ond yn dewis o symudiadau cyfreithiol ac nid yw byth yn ffynhonnell y gwir
- Darllenir y catalog darparwr/model gweithredol, mae'n well gan yr ymdrech rhesymegol isel ac yn cymhwyso terfyn o 90 eiliad fesul galwad; dangos rhesymau methiant yn gryno
- Chwarae fel naill ochr, gwrthod, ailgychwyn, cadw nodiadau symud, adolygu gemau a chadw hyd at 20 gêm yn lleol yn y porwr
- Cyfeirnod agoriad sics o'r CC0 Lichess Masters Opening Explorer gyda 1 s timeout, caching a fallback dawel
- Mae'r olwyn llygoden yn sgroll y dudalen fel arfer dros y bwrdd; dim ond Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Mae Xiangqi yn defnyddio bwrdd pren a chwedlau darn coch / du wedi'u hymgorffori

## Dechreuad cyflym

Gosod o npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Datblygu o ffynhonnell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Gwiriadau: `pnpm typecheck && pnpm test`.

## Gofynion

DeepSeek Harness bwrdd gwaith gyda model wedi'i ffurfweddu; Node.js a pnpm ar gyfer datblygu.

## Nodynnau

- Defnyddir AI yn unig i ddewis symudiadau cyfreithiol a chynhyrchu esboniadau addysgu; mae'r cleient yn cyd-fynd â'r rhestr symud cyfreithiol lleol cyn chwarae.
- Mae gemau a arbedwyd yn storio math y gêm, symudiadau, ochr, canlyniad a timestamp yn unig ⁇ dim allweddi neu luniau o'r bwrdd.

## Cyfarwydded & Credyd

GPL-3.0 neu'n hwyrach. Peiriannau rheolau: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); gweler THIRD-PARTY-NOTICES.md.

---

Am fwy o fanylion, lluniau sgrin a chyfrifydrwydd llawn, gweler y [Ystyr geiriau:](../../../README.md)

