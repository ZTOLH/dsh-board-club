[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Wan open-source plugin blong praktek long taem we i go wetem ol game ya. I no save mekem skem, Xiangqi (chess) mo Gomoku. Wup the Board Club sidebar for play against configured DSH models, undo, restart and request game reviews.

## Feature

- Lokale regelenjin validisereet alle bewegingen en terminalstaat; de AI kiest alleen van legale beweging en is nooit het bron van waarheid.
- Reads the active provider/model catalog, prefers the low reasoning effort and applies a 90 s per-call limit; shows concise failure reasons
- Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
- Chess opening reference from the CC0 Lichess Masters Opening Explorer with 1 s timeout, caching and silent fallback
- Rula blong mas i go long wan pagem normali wetem rula ya; nomo Ctrl/⌘+rula i zoom (75%–150%). Xiangqi i mekem se i gat wan rool we i stap long rod, mo i no save kam.

## Start

Instalem from npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop from source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
1980: `pnpm typecheck && pnpm test` ZTPZ.

## Requirements

DeepSeek Harness desktop blong node.js mo pnpm for development, long ol model we oli konfigurem.

## Not blong

- AI i mekem se oli save no luk legal moves mo oli gat explanation blong givim long olgeta; ol klient oli matchem wetem list ya blong legal move blong hem nomo, taem oli stap juc.
- Saved games save only game type, moves, side, result and timestamp — no keys or board snapshots.

## Lisensi mo Credits

GPL-3.0-or later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- or later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

For more details, screenshots and full documentation, see the [Full Simplified Chinese README](../../../README.md)

