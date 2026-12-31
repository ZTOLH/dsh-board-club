[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club do Consello DSH

Un complemento de práctica de xogos de taboleiro de código aberto para DeepSeek Harness (DSH) que abarca Xadrez, Xiangqi (Xadrez chinés) e Gomoku. Abrir a barra lateral do Board Club para xogar contra modelos configurados de DSH, desfacer, reiniciar e solicitar revisións de xogos.

## Características

- O motor de regras locais valida cada movemento e estado terminal; a IA só escolle movementos legais e nunca é a fonte da verdade
- Le o catálogo activo de provedores/modelos, prefire un esforzo de razoamento baixo e aplica un límite de 90 segundos por chamada; mostra concisamente os motivos do fallo
- Xoga como calquera lado, desfacer, reiniciar, manter a notación de movemento, revisar xogos e gardar ata 20 xogos localmente no navegador
- Referencia de apertura de xadrez do CC0 Lichess Masters Opening Explorer con 1 s timeout, caching e fallback silencioso
- A roda do rato despraza a páxina normalmente sobre o taboleiro; só Ctrl/ ⁇ + zoom de roda (75% ⁇ 150%). Xiangqi usa un taboleiro de madeira e sprites de pezas vermellas/negras incrustadas

## Comezo rápido

Instalar desde npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolver a partir da fonte:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Comprobas: `pnpm typecheck && pnpm test`.

## Requisitos

DeepSeek Harness desktop cun modelo configurado; Node.js e pnpm para o desenvolvemento.

## Notas

- A IA úsase só para seleccionar movementos legais e producir explicacións didácticas; o cliente coincide coa lista local de movementos legales antes de xogar.
- Os xogos gardados só almacenan o tipo de xogo, os movementos, a lateral, o resultado e a marca de tempo ⁇ sen teclas ou instantáneas do taboleiro.

## Licencias e créditos

GPL-3.0 ou posterior. Motores de regras: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); ver THIRD-PARTY-NOTICES.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

