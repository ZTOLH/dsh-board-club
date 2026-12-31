[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club del Conselh DSH

Un plugin de practica de jòc de taula open-source per DeepSeek Harness (DSH) que cobrís los jòcs d'escacs, Xiangqi (d'escaques chinés) e Gomoku.

## Caracteristicas

- Lo motor de règlas localas valida cada movement e estat terminal; l'AI causís solament d'escasenças legalas e es pas jamai la font de la vertat
- Legís lo catalogaire de proveïdor/modèl actiu, preferís l'esfòrç de rasonament bas e aplica una limita de 90 s per crida; mòstra las rasons concisas del fracàs
- Jòga coma un dels dos costats, desfar, tornar començar, gardar la notacion de movements, revisar los jòcs e salvar fins a 20 jòcs localament dins lo navigador
- Referéncia de dobertura d'escacs del CC0 Lichess Masters Opening Explorer amb 1 s de temps, caching e silent fallback
- La ròda de la mirga desplaça la pagina normalament sus lo tablèu; solament Ctrl/ ⁇ +ròda zoòma (75% ⁇ 150%). Xiangqi utiliza una taula de fusta e d'espècias rojas/negras incrustadas

## Començament rapid

Installar a partir de npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desvolopar a partir de la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verificacions: `pnpm typecheck && pnpm test`.

## Requèstas

DeepSeek Harness amb un modèl configurat; Node.js e pnpm pel desvolopament.

## Notas

- L'AI es utilizada solament per seleccionar de movements legales e produire d'explicacions pedagogicas; lo client se correspond contra la lista de movements locaus abans de jogar.
- Las partidas salvadas emmagazinan sonque lo tipe de partida, los movements, la banda, lo resultat e l'etiqueta temporala ⁇ pas cap de claus o de fotografias del taul.

## Licéncia e credits

GPL-3.0-o mai tard. Reglas de motor: chess.js (BSD-2-Clause), elephantops (GPL-3.0 o mai tard), @johnmorrisdotca/narabe (MIT); veire THIRD-PARTY-NOTICES.md.

---

Per mai de detalhs, caps d'escrans e documentacion complèta, véder lo [Completa README chinesa simplificada](../../../README.md)

