[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Un complement de pràctica de jocs de taula de codi obert per a DeepSeek Harness (DSH) que cobreix els escacs, Xiangqi (escacs xinès) i Gomoku. Obriu la barra lateral del Board Club per jugar contra models DSH configurats, desfer, reiniciar i sol·licitar revisions del joc.

## Característiques

- El motor de regles locals valida cada moviment i estat terminal; la IA només tria entre els moviments legals i mai és la font de la veritat
- Llegeix el catàleg de proveïdor/model actiu, prefereix el baix esforç de raonament i aplica un límit de 90 s per trucada; mostra concises raons de fracàs
- Juga com a banda i banda, desfer, reinicia, manté la notació de moviment, revisa jocs i desa fins a 20 jocs localment al navegador
- Referència d'obertura d'escacs de l'Explorador d'obertura CC0 Lichess Masters amb temps d'espera d'1 s, memòria cau i reserva silenciosa
- La roda del ratolí desplaça la pàgina normalment per sobre del tauler; només Ctrl/⌘+zoom de rodes (75%–150%). Xiangqi utilitza un tauler de fusta i sprites de peces vermelles/negres incrustades

## Un començament ràpid

Instal·lar des de npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolupa des de la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Comprovacions: `pnpm typecheck && pnpm test`.

## Requisits

Escriptori DeepSeek Harness amb un model configurat; Node.js i pnpm per al desenvolupament.

## Notes

- La IA només s'utilitza per seleccionar moviments legals i produir explicacions didàctiques; el client coincideix amb la llista local de moviments legals abans de jugar.
- Els jocs desats només emmagatzemen el tipus de joc, els moviments, el costat, el resultat i la marca de temps, sense claus ni instantànies de tauler.

## Licència i crèdits

GPL-3.0 o posterior. Motors de regles: chess.js (BSD-2-Clause), elephantops (GPL-3.0-o posterior), @johnmorrisdotca/narabe (MIT); vegeu NOTÍCIES-DE-TERCERS.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

