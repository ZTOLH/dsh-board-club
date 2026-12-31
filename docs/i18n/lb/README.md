[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Verwaltungsrot Club

En Open-Source Board-Spill Praxis Plugin fir DeepSeek Harness (DSH) deckt Schach, Xiangqi (Chinesesch Schach) a Gomoku. Öffnen de Board Club Sidebar fir géint konfiguréiert DSH Modeller ze spillen, undoen, nei starten an d'Spillrezensiounen ufroen.

## Features

- Lokal Regelen Motor validéiert all Beweegung an Terminal Staat; d'AI wielt nëmme vu legale Beweegungen an ass ni d'Quell vun der Wourecht
- Liest den aktiven Provider / Modell Katalog, léiwer déi niddereg Begrënnung Efforten a gëllt eng 90 s pro Opruff Limite; weist präzis Echec Grënn
- Spillt op béide Säiten, réckgängeg, nei start, bewegt Notatioun, iwwerpréift Spiller a späichert bis zu 20 Spiller lokal am Browser
- Schachöffnungsreferenz vum CC0 Lichess Masters Opening Explorer mat 1 s Timeout, Caching a stille Fallback
- Mausrad scrollt d'Säit normalerweis iwwer de Bord; nëmmen Ctrl/⌘+Rad zoomt (75%–150%). Xiangqi benotzt en Holzbrett an agebaute roude / schwaarze Stéck Sprites

## Schnell Start

Installéiert vun npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Entwéckelt aus Quell:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontrollen: `pnpm typecheck && pnpm test`.

## D'Erfuerderunge

DeepSeek Harness Desktop mat engem konfiguréierte Modell; Node.js an pnpm fir Entwécklung.

## Notzen

- AI gëtt nëmme benotzt fir legal Beweegungen ze wielen an Erklärungen ze produzéieren; de Client Mätscher géint déi lokal legal-Move Lëscht virun gespillt.
- Gespäichert Spiller späicheren nëmmen Spilltyp, Beweegungen, Säit, Resultat an Zäitstempel - keng Schlësselen oder Board Schnappschëss.

## Lizenz & Kreditt

GPL-3.0 oder spéider. Regel Motore: chess.js (BSD-2-Klausel), Elefantops (GPL-3.0-oder-spéider), @johnmorrisdotca/narabe (MIT); gesinn DRËTT-PARTY-NOTICES.md.

---

Fir méi Detailer, Screenshots an komplett Dokumentatioun kuckt [FULL Vereinfacht chinesesch README](../../../README.md)

