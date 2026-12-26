[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · **Deutsch** · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Brettspiel-Club

Open-Source-Brettspiel-Plugin für DeepSeek Harness (DSH) mit Schach, Xiangqi (Chinesisch-Schach) und Gomoku. Über die Seitenleiste spielst du gegen konfigurierte DSH-Modelle, kannst Züge zurücknehmen, neu starten und Partien auswerten lassen.

## Hauptfunktionen

- Lokale Regel-Engine prüft jeden Zug und das Spielende; die KI wählt nur aus legalen Zügen
- Liest aktiven Provider und Modell, bevorzugt niedrige Denkstufe, 90 s Limit pro Aufruf und zeigt kurze Fehlerursachen
- Seitenwahl, Zugrücknahme, Neustart, Zugliste, Partie-Review und lokales Speichern von bis zu 20 Partien im Browser
- Schach-Eröffnungsreferenz aus der CC0-Datenbank Lichess Masters Opening Explorer (1 s Timeout, Cache, stiller Fallback)
- Mausrad über dem Brett scrollt normal; nur Strg/⌘+Rad zoomt (75 %–150 %). Xiangqi mit Holzbrett und eingebetteten Figuren

## Schnellstart

Installation per npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Entwicklung aus dem Quellcode:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absoluter Pfad zum Clone>"
```
Prüfungen: `pnpm typecheck && pnpm test`.

## Systemanforderungen

DeepSeek Harness Desktop mit konfiguriertem Modell; für die Entwicklung Node.js und pnpm.

## Hinweise

- Die KI dient nur der Auswahl legaler Züge und didaktischer Erklärungen; der Client führt erst nach exakter Übereinstimmung mit der lokalen Zugliste aus.
- Gespeichert werden nur Spielart, Züge, Seite, Ergebnis und Zeitstempel — keine Schlüssel oder Brett-Snapshots.

## Lizenz und Nachweise

GPL-3.0-or-later. Regel-Engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); siehe THIRD-PARTY-NOTICES.md.

---

Alle Details, Screenshots und technische Hinweise finden Sie in [Vollständige chinesische Dokumentation](../../../README.md)
