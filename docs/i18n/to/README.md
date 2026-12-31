[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

#  ⁇ ⁇ ⁇ 

 ⁇ Open-source board-game practice plugin for DeepSeek Harness (DSH) covering Chess, Xiangqi (Chinese chess) and Gomoku. ⁇ Open the Board Club sidebar to play against configured DSH models, undo, restart and request game reviews.

## Faka'aonga'i

-  ⁇ Local rules engine validates every move and terminal state; the AI only chooses from legal moves and is never the source of truth
-  ⁇ ️ ⁇ ️ ⁇ 🏻 ⁇ ️ ⁇ 🏼 ⁇ ️ ⁇ ♀️ ⁇ ♂️ ⁇ ♀♀️ ⁇ 
-  ⁇ ️ ⁇ ️ ⁇ ⁇ ️ ⁇ Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
-  ⁇ Reference from the CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
-  ⁇ ⁇ 150% Xiangqi uses a wood board and embedded red/black piece sprites

## Fakahingoa ʻo e Faʻahinga

 ⁇ Install from npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
 ⁇ ⁇ ⁇ 
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
 ⁇: `pnpm typecheck && pnpm test`

## Requirements

 ⁇ DeepSeek Harness desktop with a configured model; Node.js and pnpm for development.

## Fakahinohino

-  ⁇ ️ AI is used only to select legal moves and produce teaching explanations; the client matches against the local legal-move list before playing.
-  ⁇ no keys or board snapshots.

## Laiseni mo e ngaahi totongi

 ⁇ GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

ʻI he ngaahi fakamatala lahi ange, screenshots mo e ngaahi tohi ngāue kotoa pē, vakai ki [Full Simplified Chinese README](../../../README.md)

