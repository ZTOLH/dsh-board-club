[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Atyvete

Peteĩ plug-in de código abierto omboguatáva DeepSeek Harness (DSH) ha'éva ajedrez, Xiangqi (ajedrez chino) ha Gomoku. Eike Club del Tablero-pe eha'ã hag̃ua umi modelo DSH oñemohendava ndive, embotove, emoñepyrũjey ha eporandu jehechajey.

## Mba'eporã

- Umi mbojojaha rendaguáva omoneĩ opaite ñemongu'e ha estado terminal; IA oiporavo umi movimiento legal-gui añónte ha araka'eve ndaha'éi pe añetegua fuente
- Ohai catálogo de proveedor activo/modelo, oiporavo esfuerzo razonamiento sa'i ha omohenda límite 90 s por llamada; ohechauka razón fallida
- Ejapo opaite mba'e, emboyke, emoñepyrũjey, eñongatu ñemongu'e, ehechajey umi ñembosarái ha eñongatu 20 ñembosaraipavẽ ne kundahárape
- Ojejapo hag̃ua peteĩ referencia CC0 Lichess Masters Opening Explorer-gui, 1 s tiempo de espera, caché ha fallback silencioso ndive
- Ratón rueda odesplaza pe página normalmente pe pizarra ári; umi zoom Ctrl/⌘+rueda añoite (75%–150%). Xiangqi oipuru peteĩ tabla yvyrágui ha umi sprite pieza pytã/morotĩva oñemboguapýva

## Oñepyrũ pya'e

Emoĩ npm guive:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Oñemoherakuã fuente-gui:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ohecha: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness escritorio peteĩ modelo configurado; Node.js ha pnpm ñemongu'e hag̃ua.

## Ñemohenda:

- IA ojeporu oiporavo hag̃uã movimiento legal ha ojapo explicación mbo'ehaópe g̃uarã; cliente ojokupyty lista de movimientos legales local ndive oñemboguata mboyve.
- Umi ñembosarái oñeñongatúva oñongatu ñembosarái tipo, movimiento, lado, resultado ha sello de tiempo añoite — ndaipóri clave térã tablero taꞌãngamýi.

## Licencia & Créditos rehegua

GPL-3.0- térã ipyahúva. Regla engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ha ipyahúva), @johnmorrisdotca/narabe (MIT); ehecha THIRD-PARTY-NOTICES.md.

---

Jehechakuaa, jehechauka ha documentación completa rehecha [LEED China Simplified Complete README](../../../README.md)

