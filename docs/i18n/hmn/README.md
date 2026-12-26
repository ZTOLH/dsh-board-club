[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Ib qho open-source board-game kev kawm plugin rau DeepSeek Harness (DSH) uas muaj Chess, Xiangqi (Chinese chess) thiab Gomoku. Nrhiav lub Board Club sidebar los ua si nrog cov qauv DSH tau teeb tsa lawm, tshem tawm, pib dua tshiab thiab thov kom rov saib xyuas qhov game.

## Cov yam ntxwv

- Cov kev cai hauv zos engine validates txhua txoj kev thiab terminal state; AI tsuas xaiv los ntawm cov kev hloov legally thiab tsis yog qhov chaw nyob ntawm lub ntsiab lus tseeb
- Nyeem cov kev pab cuam / qauv catalog, nyiam qhov qis tshaj plaws thiab siv 90 s per-call limit; qhia tau tias muaj qee yam teeb meem
- Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser
- Chess opening reference los ntawm CC0 Lichess Masters Opening Explorer nrog 1 s timeout, caching thiab tsis hais lus
- Tus ntiv tes txav mus los ntawm lub board; tsuas yog Ctrl/⌘+ntiv tees zoo (75%–150%) Xiangqi siv ib daim ntawv ntoo thiab cov duab ntxoov ntxoo liab/daus

## Ntxiv mus

Xaiv los ntawm npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Develop los ntawm cov ntaub ntawv:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kev kuaj xyuas: `pnpm typecheck && pnpm test`.

## Cov kev xav tau

DeepSeek Harness desktop nrog ib tug configured qauv; Node.js thiab pnpm rau kev loj hlob.

## Nqe

- AI yog siv los xaiv cov kev hloov thiab tsim kev piav qhia; tus neeg muas zaub ua si nrog lub npe ntawm qhov chaw mus-nyob rau hauv txoj cai ua ntej yuav pib.
- Cov kev ua si khaws cia tsuas yog cov hom, qhov chaw, sab, lub sijhawm thiab tus nqi ntawm qhov kev ua — tsis muaj cov ntiv tes lossis daim duab.

## Daim ntawv tso cai & Credits

GPL-3.0-los yog tom ntej no. Txoj cai tshuab: chess.js (BSD-2-Clause), elephantops (GPL- 3. 0 los sis tom qab ntawd), @johnmorrisdotca/narabe (MIT); saib THIRD-PARTY-NOTICES.md.

---

Rau ntau yam ntxiv, screenshots thiab tag nrho cov ntaub ntawv, saib [Full Simplified Chinese README](../../../README.md)

