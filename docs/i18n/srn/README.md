[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

A open-source board-game practice plugin fu DeepSeek Harness (DSH) di e deki gi schaak, Xiangqi (Chinese schaak) and Gomoku. Meki a Board Club sidebar fu sreka nanga konfiguri DSH modellen, undo, restart èn aksi fu luku den game.

## Feiti

- A motor fu lokal regel e luku efu wan teki de makriki, a AI no e meki muiti fu si san na den moro bun taki
- E leisi a deki-ati provider/modelo katalogu, e gi moro prakseri na den pisi ten di no abi furu fu taki èn e gebroiki 90 sekon per-call limit; e sori konpresi fasi fa wan sani kan pasa
- Spui leki wan fu den tu pisi, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
- Referisi fu a schaak-opening na ini CC0 Lichess Masters Opening Explorer nanga 1 s timeout, caching èn siksi fallback
- A mus-wiel e meki a bladzijde go na ini a b'ati; Ctrl/⌘+b'ati no man zoomi (75%–150%). Xiangqi e gebroiki wan boi-bri nanga dri pisi fu bron-blosi.

## Start

Installari fu npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop from source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Fu den: `pnpm typecheck && pnpm test` ZT0Z.

## Reki

DeepSeek Harness desktop nanga wan konfiguré model; Node.js and pnpm fu deki-ati.

## Noti

- AI de fu yepi den sma di e teki bosroiti, ma a no de fu gi leri; a kliënt musu kon na ini a lista nanga legale aksi fosi a kan taki.
- Wan savede parti e tan na ini a game-type, moves, side, result and timestamp — no key or board snapshots.

## Lisensi & Credits

GPL-3.0-of later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0 or later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Fu moro deki-ati, screenshots nanga furu tra sani, luku a wiki fu [Futu Simplified Chinese README](../../../README.md)

