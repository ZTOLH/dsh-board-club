[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

En Open-Source Board-Spill Praxis Plugin fir DeepSeek Harness (DSH) deckt Chess, Xiangqi (chinesesch Schach) an Gomoku.

## Features

- Lokal Regelen Motor validéiert all Bewegung an Terminal Staat; d'AI wielt nëmmen aus legal bewegt a ass ni d'Quell vun der Wourecht
- Liest den aktive Provider/Modell Katalog, léiwer de niddrege Grondversuergungsaufwand an applizéiert eng 90 s pro Call Limit; weist präzis Ausfallgrënn
- Spillt wéi all Säit, zréckzéien, nei starten, halen Bewegung Notatioun, iwwerpréiwen Spiller a späicheren bis zu 20 Spiller lokal am Browser
- Schachöffnungsreferenz vum CC0 Lichess Masters Opening Explorer mat 1 s Timeout, Cache a rouegem Fallback
- Mausrad scrollt d'Säit normalerweis iwwer de Board; nëmmen Ctrl / ⁇ + Rad zoomt (75% ⁇ 150%). Xiangqi benotzt e Holzbrett an agebett rout / schwaarz Stéck Sprites

## Schnell Start

Installéiert vun npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Entwéckelen aus der Quell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrolléiert: `pnpm typecheck && pnpm test`.

## D'Erfuerderunge

DeepSeek Harness Desktop mat engem konfiguréierte Modell; Node.js an pnpm fir Entwécklung.

## Notzen

- D'AI gëtt nëmmen benotzt fir legal Schrëtt auszewielen an d'Léier Erklärungen ze produzéieren; de Client passt géint déi lokal legal-Move Lëscht virum Spill.
- Späichert Spiller späicheren nëmmen Spilltyp, Beweegungen, Säit, Resultat an Zäitstempel ⁇ keng Schlësselen oder Board Snapshots.

## Lizenz & Kreditt

GPL-3.0-oder méi spéit. Regelmotoren: chess.js (BSD-2-Klausel), elephantops (GPL-3.0 oder méi spéit), @johnmorrisdotca/narabe (MIT); kuckt THIRD-PARTY-NOTICES.md.

---

Fir méi Detailer, Screenshots an komplett Dokumentatioun kuckt [FULL Vereinfacht chinesesch README](../../../README.md)

