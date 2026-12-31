[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Clwb Bwrdd DSH

Plugin ymarfer gêm bwrdd ffynhonnell agored ar gyfer DeepSeek Harness (DSH) sy'n cynnwys Chess, Xiangqi (chach Tsieineaidd) a Gomoku. Agorwch y bar ochr Club Bwrdd i chwarae yn erbyn modelau DSH wedi'u gosod, atgychwyn, ail-bwyth a gofyn am adolygiadau gêm.

## Mae'r nodweddion

- Mae'r enjin rheolau lleol yn cadarnhau pob symud a phennod terfynol; mae'r AI yn dewis ond o symudiadau cyfreithiol ac nid yw byth yn ffynhonnell y gwir
- Mae'n darllen y catalogur darparwr/model gweithredol, yn dewis yr ymdrech rhesymegol isel ac yn defnyddio terfyn 90 s am yr alwad; mae'n dangos rhesymau am ddiffyg cyfyngedig
- Chwarae fel y ddwy ochr, atgyweirio, ail-ddymuno, cadw nodi symud, adolygu gemau a achub hyd at 20 gêm yn lleol yn y porwr
- Cyfeiriad agor sgwâr o'r CC0 Lichess Masters Opening Explorer gyda 1 s timeout, caching a fallback di-ddyfalu
- Mae'r ratel llygoden yn sgrolio'r dudalen fel arfer dros y bwrdd; dim ond Ctrl/ ⁇ +rwydiau zooms (75% ⁇ 150%).

## Dechreuad cyflym

Adnewyddu o npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Datblygu o ffynhonnell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cewch: `pnpm typecheck && pnpm test`.

## Gofynion

DeepSeek Harness desktops gyda model wedi'i gosodi; Node.js a pnpm ar gyfer datblygu.

## Nodynnau

- Mae AI yn cael ei ddefnyddio dim ond i ddewis symudiadau cyfreithiol a chynhyrchu esboniadau dysgu; mae'r cleient yn cyd-fynd â'r rhestr symud cyfreithiol lleol cyn chwarae.
- Mae gemau arbed yn storio dim ond math y gêm, symud, ochr, canlyniad a thema amser ⁇ heb slew neu snapshots bwrdd.

## Cyfarwydded & Credyd

GPL-3.0 neu'n ddiweddarach. Enweithiau rheolaeth: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-neu'n ddiweddarach), @johnmorrisdotca/narabe (MIT); gweler THIRD-PARTY-NOTICES.md.

---

Am fwy o fanylion, lluniau sgrin a chyfrifydrwydd llawn, gweler y [Ystyr geiriau:](../../../README.md)

