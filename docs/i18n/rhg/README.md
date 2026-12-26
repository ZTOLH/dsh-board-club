[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Khelar Klub

DeepSeek Harness (DSH) faala board game sikhar open-source plugin: chess, Chinese chess aru gomoku. Sidebar-ot 「棋友会」 chaple practice panel khulibe, model diya khelai, undo, firi shuru aru bislekhon kora jabe.

## Khas-khas

- Local engine har ekta move aru jej jachai kore; AI shudhu valid move faala bachhe
- Active provider/model porhe, kom inference level aru 90 second limit; fail hole chhota karono dikha
- AI agi ba pichot, undo, reset, notation, analysis aru local archive (20 game porjonto)
- Lichess Masters (CC0) chess opening library, timeout aru cache shoho
- Mouse wheel diya scroll; shudhu Ctrl/⌘+wheel diya zoom (75%–150%); Chinese chessot kathar board

## Honta Shuru

npm diya install:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Source faala development:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Test: `pnpm typecheck && pnpm test`.

## Chai-ba

DeepSeek Harness Desktop + model; development faala Node.js aru pnpm.

## Khet-khet

- AI shudhu valid move bachhe aru bujhai; client local list diya move manay.
- Archive shudhu type, move, side, result aru tarikh rakhe; key ba board chobi na.

## Laisens aru Dhonnobad

GPL-3.0-or-later; chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT), THIRD-PARTY-NOTICES.md dekhaun.

---

Beshi bisari, chobi aru pura likhia faala, dekha: [Pura Sohoj Chinia README](../../../README.md)

