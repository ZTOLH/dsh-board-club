[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un complemento de práctica de xogos de mesa de código aberto para DeepSeek Harness (DSH) que abarca xadrez, Xiangqi (xadrez chinés) e Gomoku. Abre a barra lateral do Board Club para xogar contra os modelos DSH configurados, desfacer, reiniciar e solicitar revisións do xogo.

## Características

- O motor de regras locais valida cada movemento e estado terminal; a IA só elixe entre os movementos legais e nunca é a fonte da verdade
- Le o catálogo de provedor/modelo activo, prefire o baixo esforzo de razoamento e aplica un límite de 90 s por chamada; mostra concisas razóns de fracaso
- Xoga como cada lado, desface, reinicia, mantén a notación de movemento, revisa xogos e garda ata 20 xogos localmente no navegador
- Referencia de apertura de xadrez do explorador de apertura CC0 Lichess Masters con tempo de espera de 1 s, caché e reserva silenciosa
- A roda do rato percorre a páxina normalmente polo taboleiro; só Ctrl/⌘+zoom da roda (75%–150%). Xiangqi usa un taboleiro de madeira e sprites de pezas vermellas/negras incrustadas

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
Cheques: `pnpm typecheck && pnpm test`.

## Requisitos

Escritorio DeepSeek Harness cun modelo configurado; Node.js e pnpm para o desenvolvemento.

## Notas

- A IA úsase só para seleccionar movementos legais e producir explicacións didácticas; o cliente coincide coa lista local de movementos legais antes de xogar.
- Os xogos gardados só almacenan o tipo de xogo, os movementos, o lado, o resultado e a marca de tempo, sen teclas nin instantáneas do taboleiro.

## Licencias e créditos

GPL-3.0 ou posterior. Motores de regras: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ou posterior), @johnmorrisdotca/narabe (MIT); consulte AVISOS-A TERCEROS.md.

---

Para máis detalles, capturas de pantalla e documentación completa, consulte o [Completo README en chino simplificado](../../../README.md)

