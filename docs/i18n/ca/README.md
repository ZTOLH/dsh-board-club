[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de la Junta DSH

Un plug-in de pràctica de joc de taula de codi obert per a DeepSeek Harness (DSH) que cobreix Escacs, Xiangqi (escacs xinesos) i Gomoku. Obre la barra lateral del Club de Taula per jugar contra models configurats de DSH, desfà, reinicia i sol·licita revisions de jocs.

## Característiques

- El motor de regles locals valida cada moviment i l'estat terminal; la IA només escull dels moviments legals i mai és la font de la veritat
- Llegeix el catàleg de proveïdors/models actius, prefereix un esforç de raonament baix i aplica un límit de 90 segons per trucada; mostra raons concíssies d'error
- Jugar com qualsevol dels costats, desfer, reiniciar, mantenir la notació de moviment, revisar jocs i guardar fins a 20 jocs localment en el navegador
- Referència d'obertura d'escacs del CC0 Lichess Masters Opening Explorer amb 1 s de timeout, caching i silenci fallback
- La roda del ratolí desplaça la pàgina normalment sobre el tauler; només Ctrl / ⁇ + zoom de roda (75% ⁇ 150%). Xiangqi utilitza un tauler de fusta i sprites de peces rojos/negres incrustats

## Un començament ràpid

Instal·lar des de npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Desenvolupar a partir de la font:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Comprovacions: `pnpm typecheck && pnpm test`.

## Requisits

Desktop DeepSeek Harness amb un model configurat; Node.js i pnpm per al desenvolupament.

## Notes

- L'IA només s'utilitza per seleccionar moviments legals i produir explicacions d'ensenyament; el client coincideix amb la llista local de moviments legals abans de jugar.
- Els jocs guardats emmagatzemen només el tipus de joc, els moviments, la cara, el resultat i l'etiqueta de temps ⁇ no hi ha claus o instantànies del tauler.

## Licència i crèdits

GPL-3.0-o posterior. Motors de regles: chess.js (BSD-2-Clause), elephantops (GPL-3.0 o posterior), @johnmorrisdotca/narabe (MIT); veure THIRD-PARTY-NOTICES.md.

---

Per més detalls, captures d'escrí i documentació completa, consulteu el [Completa lectura simplificada xinesa](../../../README.md)

