[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

E Open-Source Board-Game Praxis Plugin fir DeepSeek Harness (DSH) déi Schach, Xiangqi (chinesesch Schach) a Gomoku deckt.

## Features

- Lokal Regelen Motor validéiert all Schrëtt an Terminal Staat; d'AI wielt nëmmen aus legale Schrëtt a ass ni d'Quell vun der Wourecht
- Liest den aktive Provider/Modellkatalog, léiwer de wéinege Grondverständnis an eng 90 s Limit pro Uruff; weist präzis Ausfallgrënn
- Spillt als all Säit, annuléiert, nei starten, halen d'Bewegung Notatioun, iwwerpréift Spiller an spuert bis zu 20 Spiller lokal am Browser
- Schachöffnung Referenz aus CC0 Lichess Masters Opening Explorer mat 1 s Timeout, Caching a still Fallback
- Mausrad rollt d'Säit normalerweis iwwer de Board; nëmmen Ctrl/ ⁇ +Rad zooms (75% ⁇ 150%). Xiangqi benotzt e Holzbrett an eingebettete rout / schwaarz Stéck Sprites

## Schnell Start

Installéiert vun npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Entwéckelt vun der Quell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## D'Erfuerderunge

DeepSeek Harness Desktop mat engem konfiguréierte Modell; Node.js an pnpm fir Entwécklung.

## Notzen

- AI gëtt nëmmen benotzt fir legal Bewegungen ze wielen an Léier Erklärung ze produzéieren; de Client mat der lokaler legal-bewegunglëscht virum Spill.
- Gespaart Spiller späicheren nëmmen Spilltyp, Bewegungen, Säit, Resultat a Zäitstempel ⁇ keng Schlëssel oder Bord Snapshots.

## Lizenz & Kreditt

GPL-3.0 oder méi spéit. Reglementer: Chess.js (BSD-2-Clause), Elephanttops (GPL-3.0-oder méi spéit), @johnmorrisdotca/narabe (MIT); kuckt THIRD-PARTY-NOTICES.md.

---

Fir méi Detailer, Screenshots an komplett Dokumentatioun kuckt [FULL Vereinfacht chinesesch README](../../../README.md)

