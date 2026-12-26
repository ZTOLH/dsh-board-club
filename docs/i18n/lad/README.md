[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Klub de Ajedrez

Plugin de kodigo abierto para aprender juegos de mesa en DeepSeek Harness (DSH): ajedrez, ajedrez chino i gomoku. La entrada 「棋友会」 en la barra lateral abre el panel de praktika para jugar, desazer, reempezar i pedir analisis kon el modelo konfigurado.

## Karakteristikas

- Motor lokal valida kada jugada i el final; la IA solo eskoge entre jugadas legales
- Lee el proveedor i modelo aktivos, usa nivel de inferensia bajo i limite de 90 segundos; muestra razon korta si falla
- Soporta IA primero o segundo, desazer, reempezar, notasion, analisis i arkivo lokal (hasta 20 partidas)
- Biblioteca de aperturas de ajedrez de Lichess Masters (CC0) kon timeout i kaché
- La rueda del mouse desplaza la pagina; solo Ctrl/⌘+rueda amplia (75%–150%); ajedrez chino usa tablero de madera

## Empieso Rapido

Instalar kon npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desarrollo desde fuente:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Pruebas: `pnpm typecheck && pnpm test`.

## Rekizitos

DeepSeek Harness Desktop kon modelo disponible; para desarrollo Node.js i pnpm.

## Notas

- La IA solo eskoge jugadas legales i esplica; el kliente iguala kon la lista lokal antes de mover.
- El arkivo solo guarda tipo, jugadas, lado, resultado i fecha, sin claves ni fotos del tablero.

## Lisensia i Rekonosimiento

GPL-3.0-or-later; dependensias chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT), ver THIRD-PARTY-NOTICES.md.

---

Para mas detalyos, imajes i dokumentasion kompleta, mirar el [README Kompleto en Chino Simplifikado](../../../README.md)

