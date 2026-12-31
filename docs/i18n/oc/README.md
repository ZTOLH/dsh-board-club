[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Conselhs DSH

Un ensamblador d'entraïnament de jòcs de taula de còde dobèrt per DeepSeek Harness (DSH) que cobrís Escacs, Xiangqi (escacs chineses) e Gomoku. Dobritz la barra lateral del Board Club per jogar contra de modèls DSH configurats, desfar, reaviar e demandar de revistas del jòc.

## Caracteristicas

- Lo motor de règlas localas valida cada movement e estat terminal; l'IA causís pas que entre de movements legals e es pas jamai la font de la vertat
- Legís lo catalòg de provesidor/modèl actiu, preferís l'esfòrç de rasonament bas e aplica un limit de 90 s per apèl; mòstra de rasons de fracàs concisas
- Jugatz coma cada costat, desfaire, reaviatz, gardatz la notacion de desplaçament, revisatz los jòcs e enregistratz fins a 20 jòcs localament dins lo navigador
- Referéncia d'inauguracion d'escacs de l'Explorator d'inauguracion dels Mèstres de Lichess CC0 amb un temps d'espèra de 1 s, en cache e un retorn silenciós
- La ròda de la mirga desplaça la pagina normalament sul tablèu; sonque Ctrl/⌘+zooms de ròda (75%–150%). Xiangqi utiliza un tablèu de fusta e d'esprits de pèça roge/negre encastrats

## Començament rapid

Installar dempuèi npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desvolopar dempuèi la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Verificacions: `pnpm typecheck && pnpm test`.

## Requèstas

burèu DeepSeek Harness amb un modèl configurat; Node.js e pnpm pel desvolopament.

## Notas

- L'IA es utilizada sonque per seleccionar de movements legals e produire d'explicacions d'ensenhament; lo client correspond a la lista de movement legal local abans de jogar.
- Los jòcs enregistrats emmagazinan pas que lo tipe de jòc, los movements, lo costat, lo resultat e l'ora — pas de claus o d'instantanèus de tablèu.

## Licéncia e credits

GPL-3.0-o-mai tard. Motors de règlas: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); veire AVIS DE TERCÈRS.md.

---

Per mai de detalhs, caps d'escrans e documentacion complèta, véder lo [Completa README chinesa simplificada](../../../README.md)

