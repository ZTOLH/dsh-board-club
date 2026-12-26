[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · **Español** · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — club de juegos de mesa

Plugin de código abierto para DeepSeek Harness (DSH) con ajedrez, xiangqi (ajedrez chino) y gomoku. Desde la barra lateral puedes jugar contra los modelos configurados en DSH, deshacer, reiniciar y pedir un análisis de la partida.

## Funciones principales

- Motor de reglas local valida cada jugada y el final; la IA solo elige entre movimientos legales
- Lee el proveedor y modelo activos, solicita el nivel de razonamiento bajo, límite de 90 s por llamada y muestra el motivo del fallo
- Elegir lado, deshacer, reiniciar, registrar jugadas, revisar partidas y guardar hasta 20 partidas en el navegador
- Referencia de aperturas de ajedrez de Lichess Masters Opening Explorer (CC0) con 1 s de timeout, caché y retroceso silencioso
- La rueda sobre el tablero desplaza la página; solo Ctrl/⌘+rueda ajusta el zoom (75%–150%). Xiangqi usa tablero de madera y fichas integradas

## Inicio rápido

Instalar desde npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desarrollo desde el código:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<ruta absoluta del clon>"
```
Comprobaciones: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness escritorio con un modelo configurado; Node.js y pnpm para desarrollo.

## Notas

- La IA solo selecciona jugadas legales y genera explicaciones; el cliente ejecuta la jugada únicamente tras coincidir con la lista local de movimientos legales.
- Los archivos guardan solo tipo de juego, jugadas, bando, resultado y fecha; nunca claves ni instantáneas del tablero.

## Licencia y créditos

GPL-3.0-or-later. Motores: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md.

---

Para detalles completos, capturas y notas técnicas, consulte [Documentación completa en chino](../../../README.md)
