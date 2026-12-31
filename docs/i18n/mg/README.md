[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ny plugin fahalalana ny fahalalana ny vondrona an’ny DeepSeek Harness (DSH) ary mampiditra ny Chess, Xiangqi (chess syan’ny Tany), ary Gomoku. Famaranana ny fahalalana ny Board Club sy ny vondrona amin’ny DSH model dia nandritra ny vondrona, ny vondrona ny vondrona, ary ny vondrona ny vondrona.

## Endri-javatra

- Ny engine fahalalana ny vondrona dia mampiditra ny vondrona sy ny vondrona; ny AI dia mampiditra ny vondrona sy ny vondrona ary tsy dia nandritra ny vondrona.
- Nampiditra ny kely ny provider sy ny model, nampiditra ny vondrona sy ny vondrona, ary nampiditra ny 90 s sy ny vondrona; nampiditra ny vondrona ny vondrona.
- Famaranana ny vondrona, ny vondrona, ny vondrona, ny vondrona, ny vondrona ary ny vondrona ny vondrona.
- Ny vondrona fahalalana ny vondrona an’ny CC0 Lichess Masters Opening Explorer, ny vondrona sy ny vondrona, ny vondrona sy ny vondrona.
- Ny vondrona ny vondrona dia mampiditra ny vondrona sy ny vondrona; ny vondrona ny vondrona dia mampiditra ny vondrona sy ny vondrona. Xiangqi dia mampiditra ny vondrona sy ny vondrona.

## Manomboka haingana

Famaranana ny npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Famaranana ny vondrona:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
N: `pnpm typecheck && pnpm test`.

## Fepetra takiana

N: DeepSeek Harness desktop sy amin'ny model dia fitarahan'ny fahana; Node.js ary pnpm izay mampiditra ny fahana.

## Fanamarihana

- N: AI dia nandritra ny fahalalam-baovina sy ny fahalalam-baovina ny vondrona; ny fahalalam-baovina dia nandritra ny fahalalam-baovina amin'ny fahalalam-baovina amin'ny vondrona.
- N: Ny fahalalam-baovina dia mampiditra ny fahalalam-baovina, ny fahalalam-baovina, ny fahalalam-baovina, ny fahalam-baovina ary ny fahalalam-baovina — dia nandritra ny fahalalam-baovina sy ny fahalalam-baovina.

## Fahazoan-dàlana sy trosa

N: GPL-3.0-or-later. Ny fahalalam-baovina: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); nandritra ny THIRD-PARTY-NOTICES.md.

---

Raha mila tsipiriany bebe kokoa, sary sy antontan-taratasy feno dia jereo ny [Famakiana feno amin'ny teny sinoa tsotra](../../../README.md)

