[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club le Junta DSH

Un plugin práctica juegos de mesa u código abierto utia'al DeepSeek Harness (DSH) ku k'ubik Ajedrez, Xiangqi (Ajedrez Chino) yéetel Gomoku. Abra la barra lateral del Club de Tablero para jugar contra modelos DSH configurados, desfacer, reiniciar y solicitar revisiones de juego.

## Características

- Le motor reglas locales valida cada movimiento yéetel le estado terminal; la IA ku elegirá solo entre los movimientos legales y nunca será la fuente de la verdad
- Le le catálogo activo proveedor/modelo, prefiere u esfuerzo razonamiento baja yéetel aplica un límite de 90 s por llamada; muestra razones concisas falla
- Juegos ti' le navegador: ju'unil seguridad, desfacer, reiniciar, mantener la notación movimientos, revisar juegos yéetel guardar hasta 20 juegos localmente en el navegador
- Referencia aperturas ti' ajedrez u le CC0 Lichess Masters Opening Explorer yéetel tiempo límite 1 s, almacenamiento en caché y fallback silencioso
- Le rueda u mouse ku desliza le página normalmente ti' le tablero; chéen Ctrl/⌘+rueda ku zooma (75%–150%).

## Inicio rápido

Instalar ti' npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desarrollar a partir de fuente:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Controles: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Arnese escritorio yéetel un modelo configurado; Node.js y pnpm para desarrollo.

## Notas

- Le IA ku usa utia'al seleccionar le movimientos legales yéetel producir explicaciones u enseñanza; le cliente coincide yéetel la lista local de movimientos-legales antes de jugar.
- Le juegos guardados almacenan solo le tipo juego, movimientos, lado, resultado yéetel sello horario — no teclas ni instantáneas del tablero.

## Licencia & Créditos

GPL-3.0-o'ol u ma'alob. motores reglas: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0- o'ol le ma'alobil le código fuente, ka'anal calidad yéetel seguridad.

---

Para u ma'alo'ob detalles, capturas pantalla yéetel documentación completa, consulte le [Chino simplificado completo README](../../../README.md)

