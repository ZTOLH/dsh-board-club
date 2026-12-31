[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de Junta DSH

Un plugin de pràctica de joc de taula de codi obert per a DeepSeek Harness (DSH) que cobreix X'ah, Xiangqi (X'ah xinès) i Gomoku.

## Característiques

- El motor de regles locals valida cada moviment i estat terminal; l'IA només trien entre moviments legals i mai és la font de veritat
- Llegeix el catàleg de proveïdors/modells actius, prefereix l'esforç raonacional baix i aplica un límit de 90 s per trucada; mostra raons concises de fallida
- Jugar com a cada costat, desactivar, reiniciar, mantenir la notació de moviment, revisar jocs i guardar fins a 20 jocs localment en el navegador
- Referència d'obertura de xake del CC0 Lichess Masters Opening Explorer amb 1 s timeout, caching i fallback silenciós
- La roda del ratolí desplaça la pàgina normalment sobre el tabló; només Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi utilitza una taula de fusta i sprites rojos / negres incrustats

## Un començament ràpid

Installació a partir de npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolupada des de la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checs: `pnpm typecheck && pnpm test`.

## Requisits

DeepSeek Harness desktop amb un model configurat; Node.js i pnpm per al desenvolupament.

## Notes

- L'IA només s'utilitza per seleccionar moviments legals i produir explicacions d'ensenyament; el client coincideix amb la llista local de moviments legalis abans de jugar.
- Els jocs guardats només emmagatzemen el tipus de joc, moviments, costants, resultat i timestamp ⁇ cap tecla o instantànies de taula.

## Licència i crèdits

GPL-3.0 o posterior. Engines de regles: chess.js (BSD-2-Clause), elephantops (GPL-3.0-o posterior), @johnmorrisdotca/narabe (MIT); veure THIRD-PARTY-NOTICES.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

