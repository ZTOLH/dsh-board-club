[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Junta Club-pe guarã

Peteĩ plug-in de código abierto omboguatáva ñembosarái DeepSeek Harness (DSH) -pe g̃uarã, oikehápe Ajedrez, Xiangqi (ajedrez chino) ha Gomoku.

## Mba'eporã

- Reglas locales motor omoañete opaite movimiento ha estado terminal; IA oiporavo movimiento legal ha araka'eve ndaha'éi añetegua fuente
- Omoñe'ê proveedor activo/modelo catálogo, oiporavo esfuerzo de razonamiento sa'i ha omohenda límite 90 s por llamada; ohechauka razón fallida
- Eha'ã oimeraẽ lado-pe, emboyke, emoñepyrũjey, eñongatu notación de movimiento, ehecha jey umi ñembosarái ha eñongatu 20 ñembosaraipavẽ ne kundahárape
- Referencia de apertura de ajedrez CC0 Lichess Masters Opening Explorer-gui 1 s tiempo de espera, caché ha ñembohekove kirirĩháme
- Mávapa oipuru pe ta'ãnga ha mba'e'oka ombojere hag̃ua kuatiarogue, Ctrl/ ⁇ +ta'ãnga añónte oñemombarete (75% ⁇ 150%).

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

DeepSeek Harness escritorio peteĩ modelo configurado ndive; Node.js ha pnpm akãrapu'ãrã.

## Ñemohenda:

- IA ojeiporu oiporavo hag̃uã umi movimiento legal ha ojapo explicación de enseñanza; cliente ojokupyty lista de movimientos legales local ndive oñembosarái mboyve.
- Umi ñembosarái oñeñongatúva oguereko mba'eichagua ñembosaráirã, movimiento, lado, resultado ha tiempo ⁇ ndaipóri teclas térã tabla instantánea.

## Licencia & Créditos rehegua

GPL-3.0- térã ipyahuvéva. Regla motores: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ha ipyahuveva), @johnmorrisdotca/narabe (MIT); ehecha THIRD-PARTY-NOTICES.md.

---

Jehechakuaa, jehechauka ha documentación completa rehecha [LEED China Simplified Complete README](../../../README.md)

