[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Een open-source Plugin fir DeepSeek Harness (DSH) fir Schach, Xiangqi (chinesesch Schach) an Gomoku. Öppne d'Board Club-Seitenleiste, um géint konfiguriert DSH-Modelle ze spelen, Bewegung zu rëckgängig, neie Sitzung ze starten an Spälerreview ze erheben.

## Features

- Lëtze lokal Regelsystem validéiert all Bewegung an Endzustand; d'KI wëllt nur aus legalen Bewegungen wäi ass nie d'Quelle vun Wahrheit
- Lëscht d'aktuell Provider/Model-Katalog, wëllt d'käschte Rechenspëtz an wäert e 90 s pro-Aufruf-Limite; zei kürzere Misserfolg-Gronden
- Spielet als eischt Seit, Bewegung zënn, neie Sitzung ze starten, Bewegung notéieren, Spälerreview ze mëttlech an bis zu 20 Späler opgespäret im Browser
- Schach-Startverzehl aus dem CC0 Lichess Masters Opening Explorer mat 1 s Timeout, Caching an stille Fallback
- Mausrad scrolléiert de Seite normalerweise über d'Plaz; eischt Ctrl/⌘+Räder zoomt (75%–150%). Xiangqi benotzt e Holzplaz an eingebauten roter/blaue Stück-Sprites

## Schnell Start

Installéiert vun npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Entwësselt vun der Quelle:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroll: `pnpm typecheck && pnpm test`.

## D'Erfuerderunge

DeepSeek Harness Desktop mat e konfiguriert Model; Node.js an pnpm fir Entwëttung.

## Notzen

- AI gëtt eischt fir d'legalen Bewegungen auszewiechen an didaktiesch Erklärungen ze erzeugen; d'Klient verféierdt sicht d'lokale Liste vun legalen Bewegungen, bevor hie spielt.
- Gespeicherte Spëtz lässe eischt den Spëtztyp, Bewegungen, Seit, Resultat an Timestamp — kee Schlësser oder Brett-Snapshots.

## Lizenz & Kreditt

GPL-3.0-oder-später. Regelsysteme: chess.js (BSD-2-Clause), elephantops (GPL-3.0-oder-später), @johnmorrisdotca/narabe (MIT); vun der Datei THIRD-PARTY-NOTICES.md.

---

Fir méi Detailer, Screenshots an komplett Dokumentatioun kuckt [FULL Vereinfacht chinesesch README](../../../README.md)

