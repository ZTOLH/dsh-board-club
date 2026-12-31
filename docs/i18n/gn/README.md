[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Junta DSH

Peteĩ jokupytyha mbo'epy apopyre Open-source DeepSeek Harness (DSH) rehegua, ombojereva Chess, Xiangqi (chess chino) ha Gomoku.

## Mba'eporã

- Motoro reglamentación local omoañete opaite movimiento ha estado terminal; IA oiporavo movimiento legal-gui añónte ha araka'eve ndaha'éi fuente de verdad
- Oñe'ẽ catálogo proveedor/modelo activo, oiporavove'ỹve esfuerzo razonamiento mbovy ha oiporu límite 90 s-pe llamada; ohechauka umi mba'evaiete
- Ejapo taha'e ha'éva, embohape, eipytyvõ, emohenda jehaipyre, ehecha ñoha'ãnga ha eñongatu 20 ñoha'anga peve pe ñanduti kundaharape
- Referencia de apertura de ajedrez CC0 Lichess Masters Opening Explorer-gui 1 s tiempo, caching ha fallback ñemomirĩva ndive
- Mouse wheel ojere página normalmente sobre la tabla; Ctrl/ ⁇ +ronda zoom (75% ⁇ 150%). Xiangqi oiporu ta'anga yvyra ha pirapire pytã/pyahu omohendava

## Oñepyrũ pya'e

Instalación npm guive:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Oñemoheñói fuente:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness escritorio orekóva modelo configurado; Node.js ha pnpm desarrollo-pe guarã.

## Ñemohenda:

- AI ojeporu ojeporavo hag̃ua movimiento legal ha omoherakuã hag̃ua explicación docente; cliente ojoaju lista local de movimientos legales rehe oha'ã mboyve.
- Umi juego oñeñongatuva'ekue omohendáva ñoha'anga, movimiento, lado, resultado ha tiempo-stamp ⁇ ndaipóri tecla térã ta'angambyry mbohasáva.

## Licencia & Créditos rehegua

GPL-3.0 térã upéicharamo. motores de regla: chess.js (BSD-2-Clause), elephantops (GPL-3.0- térã upéichato upéicharamo), @johnmorrisdotca/narabe (MIT); ehecha THIRD-PARTY-NOTICES.md.

---

Jehechakuaa, jehechauka ha documentación completa rehecha [LEED China Simplified Complete README](../../../README.md)

