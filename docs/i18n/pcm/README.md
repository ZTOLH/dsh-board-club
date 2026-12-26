[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Board Game Practice Plugin

One open-source board-game practice plugin for DeepSeek Harness (DSH) wey cover Chess, Xiangqi (Chinese chess) and Gomoku. Open di Board Club sidebar to play di DSH model wey you set, undo, restart and ask am to review di game.

## Di Main Thing Dem

- Local rules engine dey check every move and final state; AI only dey choose from legal moves and e no be di source of truth
- E dey read di active provider/model list, e dey prefer low reasoning effort and put 90 s limit per call; e dey show short reason when something fail
- Play any side, undo, restart, keep move notation, review games and save up to 20 games locally for your browser
- Chess opening reference from CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Mouse wheel over di board dey scroll di page normally; only Ctrl/⌘+wheel dey zoom (75%–150%). Xiangqi get wood board and red/black piece sprites inside

## How to Start Am Quick

Install from npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop from source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Wetin You Need

DeepSeek Harness desktop with one model wey don set; Node.js and pnpm for development.

## Take Note

- AI only dey help choose legal move and give teaching explanation; di client dey match against local legal-move list before e play am.
- Saved games only get game type, moves, side, result and timestamp — no keys or board snapshots.

## License & Credit

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); check THIRD-PARTY-NOTICES.md.

---

For all di details, screenshots and technical notes, check [Full Chinese Doc](../../../README.md)

