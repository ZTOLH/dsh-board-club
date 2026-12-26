[简体中文](README.md) · [English](README.en.md) · [한국어](README.ko.md) · [日本語](README.ja.md) · [Русский](README.ru.md) · [Español](README.es.md) · [Français](README.fr.md) · **Deutsch** · [Português](README.pt.md) · [Italiano](README.it.md) · [हिन्दी](README.hi.md) · [বাংলা](README.bn.md) · [Bahasa Indonesia](README.id.md) · [اردو](README.ur.md) · [Nigerian Pidgin](README.pcm.md) · [مصرى](README.ar.md) · [मराठी](README.mr.md) · [Tiếng Việt](README.vi.md) · [తెలుగు](README.te.md) · [Kiswahili](README.sw.md) · [Hausa](README.ha.md) · [Türkçe](README.tr.md) · [لہندا پنجابی](README.pa.md) · [தமிழ்](README.ta.md) · [粵語](README.yue.md) · [吳語](README.wuu.md) · [فارسی (ایران)](README.fa.md) · [ไทย](README.th.md) · [ગુજરાતી](README.gu.md) · [ಕನ್ನಡ](README.kn.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Українська](README.uk.md) · [Čeština](README.cs.md) · [Svenska](README.sv.md) · [Dansk](README.da.md) · [Suomi](README.fi.md) · [Norsk bokmål](README.nb.md) · [Ελληνικά](README.el.md) · [עברית](README.he.md) · [Română](README.ro.md) · [Magyar](README.hu.md) · [Български](README.bg.md) · [Bahasa Melayu](README.ms.md) · [Filipino](README.tl.md) · [မြန်မာဘာသာ](README.my.md) · [ភាសាខ្មែរ](README.km.md) · [नेपाली](README.ne.md) · [മലയാളം](README.ml.md) · [Azərbaycan](README.az.md) · [Oʻzbekcha](README.uz.md) · [繁體中文](README.zh-TW.md)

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

Alle Details, Screenshots und technische Hinweise finden Sie in [Vollständige chinesische Dokumentation](README.md)
