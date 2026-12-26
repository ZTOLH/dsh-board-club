[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A open-source board-game practice plugin for DeepSeek Harness (DSH) covering Chess, Xiangqi (Chinese chess) and Gomoku.Abrir the Board Club sidebar to play against configured DSH models, undo, restart and request game reviews.

## Функции

- Local rules engine validates every move and terminal state; the AI chooses only from legal moves and is never the source of truth - 10.09.2018 - 3:56 AM
- 1.2.3.4.5.6.1.10.17.18.19.11.32.12.20.21.41.51.61.71.81.91.0.0 192.0-255.254.15.13.14.22.42.52.62.72.82.92 100% Reads the active provider/model catalog, prefers the low reasoning effort and applies a 90 s per-call limit; shows concise failure reasons
- Играйте как любая сторона, удваивайте, рестартируйте, держите перемещение нотаций, просмотрите игры и сохраните до 20 игр локально в браузере
- Referencia de apertura del CC0 Lichess Masters Opening Explorer con 1 s timeout, caching y silencioso fallback
- Mouse wheel scrolls the page normally over the board; only Ctrl/⌘+wheel zooms (75%–150%). Xiangqi uses a wood board and embedded red/black piece sprites. [edit]

## Quick Start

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
1980: `pnpm typecheck && pnpm test`.

## Рекомендации

DeepSeek Harness desktop with a configured model; Node.js and pnpm for development.

## Ноты

- AI 100% legal.AI 150% Legal.AI200 %Legal.AI300 1/4/2016 1:09 AM | 1 Comment |
- Saada'an game's store only game type, moves, side, result and timestamp - no keys or board snapshots.

## Licence & Credits

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- or later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

For more details, screenshots and full documentation, see the Detailed description of this page. [Simplified Chinese README](../../../README.md)

