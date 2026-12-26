[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un código abierto-juego de mesa práctica plugin para DeepSeek Harness (DSH) que cubre Chess, Xiangqi (cheque chino) y Gomoku. Abra el Board Club barra lateral para jugar contra modelos configurados DSH, desfacer, reiniciar y solicitar revisiones del juego.

## Características

- Uñakirix uka reglas localesaxa walichachiwayi juc'amp ch'amapatwa; IA-jj jan walt'äwinjja janiw khitis jutirikiti, akapachasti janiw qhisqhati
- Ler el catálogo activo del proveedor/modelo, prefiere la baja capacidad de razonamiento y aplica un límite de 90 s por llamada; muestra razones concisas de falla
- Jucha, deshacer, restartizar, mantene la notación del movimiento, revisar partidas y guardar hasta 20 partidas localmente en el navegador
- Ajedrez abriendo referencias del CC0 Lichess Masters Opening Explorer con 1 s de tiempo límite, almacenamiento en caché y silencio fallback
- Rueda del ratón: rueda ukata mä tamiz de madera ukat 150%-175% ukata. Xiangqi: ruedita ukata mayt'i, jan ukasti rueda de mouse ukanx ch'amachatäni (Ctrl/⌘+rueda)

## Inicio Rápido

Instalar npm-t'ax:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Jamuqa:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Requerimientos

DeepSeek Harness desktop ukax mä modelo configurado; Node.js ukat pnpm desarrollo-rjam.

## Nota

- IA-xa jan walt'äwinak apsuñjamwa ch'amachatäni, ukatx aka jutir amuyut yatichañ amtañataki; clientejj mä lista de movimientos legales locales-ar mayjt'asina.
- Juegos guardados almacenan solamente el tipo de juego, movimientos, lado, resultado y fecha — no hay teclas ni instantáneas del tablero.

## Licencia & Créditos

Regla motores: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or later), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md

---

Jaqenak jan walt'äwinx, pantallas ukat documentación completat uñjirïta. [Chino simplificado README](../../../README.md)

