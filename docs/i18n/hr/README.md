[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub odbora DSH

Otvoreni plugin za vježbanje igre na ploči za DeepSeek Harness (DSH) koji pokriva šah, Xiangqi (kineski šah) i Gomoku.

## Označenja

- Lokalni mehanizam pravila potvrđuje svaki potez i terminalni stanje; AI samo bira od pravnih poteza i nikada nije izvor istine
- Čita aktivni katalog pružatelja/modela, preferira mali napor razuma i primjenjuje ograničenje od 90 sekundi po pozivu; pokazuje kratke razloge neuspjeha
- Igrajte na bilo kojoj strani, otkažite, pokrenite ponovno, držite notiranje kretanja, pregledajte igre i spasim do 20 igara lokalno u pregledniku
- Referenca za otvaranje šahova iz CC0 Lichess Masters Opening Explorer-a s 1s timeout, keshing i tihim povratkom
- Miša kola obično prebaci stranicu preko ploče; samo Ctrl/ ⁇ +kolica zoom (75% ⁇ 150%). Xiangqi koristi drvenog ploča i ugrađene crvene/crne komade sprita

## Brz početak

Instalirajte od npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvoj iz izvora:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop s konfiguriranim modelom; Node.js i pnpm za razvoj.

## Unimka

- AI se koristi samo za odabir pravnih poteza i proizvodnju obrazloženja učenja; klijent se udovoljava lokalnom spisku pravnih potezova prije igranja.
- Sačuvane igre pohranjuju samo tip igre, poteze, stranu, rezultat i časovni stub ⁇ bez ključeva ili snimaka na ploči.

## Licencje i krediti

GPL-3.0 ili novije. Pravilnik motori: chess.js (BSD-2-Clause), elephanttops (GPL-3.0- ili noviji), @johnmorrisdotca/narabe (MIT); gledajte THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

