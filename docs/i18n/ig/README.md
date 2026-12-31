[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin ezele ebe ezele na DeepSeek Harness (DSH) ebe ezele na Chess, Xiangqi (Chinese chess) na Gomoku. Omae ezi ezele sidebar na Board Club ebe ezele na model ebe ezele, undo, restart, na request review na game.

## Ihe Ndị Dị Mkpa

- Engine ezi ezele ebe ezele na move na terminal state; AI ezi ezele ebe ezele na move ebe ezele, na ebe ezele ebe ezele.
- Ezi ezele provider/model catalog ebe ezele, ebe ele ezi ezele na low reasoning effort, na apply 90 s per-call limit; ezi ezele ebe ezele na reason failure.
- Omae ezi ezele na side, undo, restart, keep notation na move, review game, na save up to 20 game na browser.
- Chess opening reference na CC0 Lichess Masters Opening Explorer na 1 s timeout, caching na silent fallback.
- Mouse wheel ezi ezele ebe ezele na page na board; only Ctrl/⌘+wheel ezi ezele zoom (75%–150%). Xiangqi ezi ezele na wood board na embedded red/black piece sprites.

## Malite Ngwa ngwa

Install na npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop na source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Eze na `pnpm typecheck && pnpm test`.

## Ihe Ndị A Chọrọ

DeepSeek Harness desktop na model ezie, Node.js na pnpm ede iwe.

## Ihe odide

- AI eze na iche na ebele na nke na ebele, na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele ezi ebele na ebele
- Eze ebe eze na ebe, ebe, ebe, ebe na ebe ebe — eze ebe ebe ebe ebe ebe

## Akwụkwọ ikike & Ebe E Si Nweta

GPL-3.0-or-later. Eze ezi aha: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); eze THIRD-PARTY-NOTICES.md.

---

Maka nkọwa ndị ọzọ, nseta ihuenyo na akwụkwọ zuru ezu, lee [Ịgụ Ihe Ndị Dịịrị Ọgụgụ Chinese](../../../README.md)

