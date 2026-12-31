[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un complemento de práctica para xogos de tablero aberto para DeepSeek Harness (DSH), que cobre o Xadrez, Xiangqi (xadrez chinés) e Gomoku. Abra o panel do Board Club para xogar contra modelos configurados no DSH, desfacer movements, reiniciar e pedir revisións de partidas.

## Características

- O motor de regras locais valida cada movemento e estado final; o IA só elixe entre movimentos válidos e nunca é a fonte da verdade
- Le o catálogo do proveedor/modelo activo, prefírese o esforzo de raciocinio baixo e se aplica un límite de 90 segundos por chamada; mostra razóns concisas de fallo
- Pode xogar como calquera das partes, desfacer movimentos, reiniciar, gardar a notación dos movements, revisar partidas e gardar ata 20 partidas localmente no navegador
- Referencia de abertura de xadrez do CC0 Lichess Masters Opening Explorer con tempo de espera de 1 s, caché e fallo silencioso
- O rodaxe do ratón desliza a páxina normalmente sobre o tablero; só o Ctrl/⌘+rodaxe zooma (75%–150%). O Xiangqi usa un tablero de madeira e sprites embutidos de pezas verdes e negras

## Comezo rápido

Instale a través do npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolva a partir da fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verificacións: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness desktop con un modelo configurado; Node.js e pnpm para desenvolvemento.

## Notas

- O IA só se usa para seleccionar movements léxicos e producir explicacións de ensino; o cliente compara contra a lista local de movimentos léxicos antes de jugar.
- Os xogos gardados almacenan só o tipo de xogo, os movements, o bando, o resultado e a marca de tempo — non teñen códigos ni capturas do tablero.

## Licencias e créditos

GPL-3.0 ou posterior. Engines de regras: chess.js (BSD-2-Clause), elephantops (GPL-3.0 ou posterior), @johnmorrisdotca/narabe (MIT); vea THIRD-PARTY-NOTICES.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

