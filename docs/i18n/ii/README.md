[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Tso-ke Klub

DeepSeek Harness (DSH) gge ke-zhyex sse-zzit plugin: chess, Zzit-nyi chess, gomoku. Sidebar 「棋友会」 zo, mox-shex ke gga, model gge ex, undo, oz zzyx, ndo-mo.

## Sse-zhybbu

- Local engine ex-zhyex ndo-zyx; AI ndo-zyx mox gga zza
- Provider/model hxep, mox-shex la, 90 segundos ap-zyx; ap-ex gge mo
- AI nyip mox ba ox, undo, reset, notation, analysis, local archive (20 zza)
- Lichess Masters (CC0) chess opening library, timeout gge cache
- Mouse wheel ex-mo; Ctrl/⌘+wheel zyx-zo (75%–150%); Zzit-nyi chess si-ke

## Hxep-zzit ap-zyx

npm gge ke:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Source gge bbu-ndzu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Tso: `pnpm typecheck && pnpm test`.

## Ap-dzu sse

DeepSeek Harness Desktop + model; source bbu-ndzu Node.js gge pnpm.

## Zzit-mo

- AI ndo-zyx mox gga zza, client local list gge mox ndo.
- Archive type, mox, ox, result, tso-nyi zza; key ba board ap-ke.

## Bbu-la gge ndo

GPL-3.0-or-later; chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT), THIRD-PARTY-NOTICES.md hxep.

---

Bahu zzit-mo, ap-zo lox gge zzit-hmo, hxep: [Nuosu-ndza Zzit-hmo README](../../../README.md)

