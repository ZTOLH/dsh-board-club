[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de conselh DSH

Un plugin de practica de jòc de taula open-source per DeepSeek Harness (DSH) que cobrís Chess, Xiangqi (chess chinés) e Gomoku.

## Caracteristicas

- Lo motor de reglas localas valida cada movement e estat terminal; l'IA escòcia solament d'eissits legals e es mai la font de vertat
- Legís lo catalan actiu del proveïdor/modèl, preferís l'esfòrç de racionalizacion bas e aplica un limit de 90 s per apèl; mostra de rasons concisas de mancadura
- Joguèri coma cada costat, revoquéri, reiniciarai, gardarai la notacion de movement, revisquevi los jòcs e salvi até 20 jòcs localament dins lo navigador
- Referéncia d'obertura d'escacs del CC0 Lichess Masters Opening Explorer amb 1 s timeout, caching e fallback silenciós
- La ròda de la soleta rola normalament la pagina sus lo tablèu; solament Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi utiliza una taula de fusta e d'espriits enredats de pèças rossas/negras

## Començament rapid

Installacion a partir de npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desvolopar de la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Requèstas

DeepSeek Harness desktop amb un modèl configurat; Node.js e pnpm per lo desvolopament.

## Notas

- L'IA es utilizada solament per seleccionar de movements legals e produrre d'explicacions pedagogicas; lo client se correspond amb la lista de movements legalas localas abans de jogar.
- Los jòcs salvats gardan pas que lo tipe de jòc, los movements, la laterala, lo resultat e l'estampèl d'ora ⁇ pas de teclas o de fotografias de taula.

## Licéncia e credits

GPL-3.0 o mai tard. Motors de règla: chess.js (BSD-2-Clause), elephantops (GPL-3.0-o mai tard), @johnmorrisdotca/narabe (MIT); veire THIRD-PARTY-NOTICES.md.

---

Per mai de detalhs, caps d'escrans e documentacion complèta, véder lo [Completa README chinesa simplificada](../../../README.md)

