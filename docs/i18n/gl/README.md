[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Consellería DSH

Un plugin de práctica de xogo de mesa de código aberto para DeepSeek Harness (DSH) que abarca Xaches, Xiangqi (Xaches chinés) e Gomoku.

## Características

- O motor de regras locais valida cada movemento e estado terminal; a IA só elixe dos movementos legais e nunca é fonte de verdade
- Ler o catálogo activo do provedor/modelo, preferir o baixo esforzo de razoamento e aplicar un límite de 90 segundos por chamada; mostrar razóns concisas de fallo
- Xogar como lado, desactivar, reiniciar, manter notación de movemento, revisar xogos e guardar ata 20 xogos localmente no navegador
- Referencia de apertura de xadrez do CC0 Lichess Masters Opening Explorer con 1 s de tempo, cache e retroceso silencioso
- A roda do rato rola a páxina normalmente sobre o tablero; só Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi usa unha placa de madeira e sprites vermello / negro incorporados

## Comezo rápido

Instalación desde npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolver a partir da fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Cheques: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness desktop con un modelo configurado; Node.js e pnpm para desenvolvemento.

## Notas

- A IA só se usa para seleccionar movementos legais e producir explicacións de ensino; o cliente coincide coa lista local de movimentos legais antes de xogar.
- Os xogos guardados almacenan só o tipo de xogo, movementos, lado, resultado e timestamp ⁇ ningún teclado ou instantáneas do tablero.

## Licencias e créditos

GPL-3.0 ou posterior. motores de reglas: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ou posterior), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

