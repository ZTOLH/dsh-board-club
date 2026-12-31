[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un plugin d'exercici de joc de taula obert per DeepSeek Harness (DSH) que cobreix el xèss, xiangqi (xèss chinesos) i gomoku. Obre el menú lateral del Board Club per jugar contra models configurats de DSH, anul·lar, reiniciar i demanar revisió de joc.

## Característiques

- L'enginyeria local de regles valida cada moviment i estat final; l'IA només escull entre moviments vàlids i mai és la font de veritat.
- Llegeix el catàleg del proveïdor/model actiu, prefereix el baix esforç de raonament i aplica un límit de 90 segons per petició; mostra raons concises d'error.
- Juga com a qualsevol dels dos costats, anul·la, reinicia, conserva la notació del moviment, revisa jocs i guarda fins a 20 jocs localment al navegador.
- Referència d'obertures de xèss del Lichess Masters Opening Explorer amb temps de 1 segon, cacheig i fallback silenciós.
- El ròtol de ratolí recorre normalment la pàgina sobre la taula; només amb Ctrl/⌘+ròtol es fa zoom (75%–150%). Xiangqi utilitza una taula de muntanya i imatges embatades de peces vermelles i negres.

## Un començament ràpid

Instal·la des d'npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolupa des del codi font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Comprovació: `pnpm typecheck && pnpm test`.

## Requisits

DeepSeek Harness per desktop amb un model configurat; Node.js i pnpm per al desenvolupament.

## Notes

- L'IA s'utilitza només per seleccionar moviments lògics i generar explicacions d'ensenyament; el client compara amb la llista local de moviments lògics abans de jugar.
- Els jocs guardats contenen només el tipus de joc, els moviments, el costat, el resultat i la marca de temps — cap clau ni snapshots de la posició del tauler.

## Licència i crèdits

GPL-3.0 o posterior. Engines de regles: chess.js (BSD-2-Clause), elephantops (GPL-3.0 o posterior), @johnmorrisdotca/narabe (MIT); veure THIRD-PARTY-NOTICES.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

