[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin za vježbanje društvenih igara otvorenog koda za DeepSeek Harness (DSH) koji pokriva šah, Xiangqi (kineski šah) i Gomoku. Otvorite bočnu traku Board Cluba da igrate protiv konfigurisanih DSH modela, poništite, ponovo pokrenite i zatražite pregled igre.

## Karakteristike

- Motor lokalnih pravila potvrđuje svaki potez i stanje terminala; AI bira samo između legalnih poteza i nikada nije izvor istine
- Čita aktivni provajder/model katalog, preferira nizak napor u zaključivanju i primjenjuje ograničenje od 90 s po pozivu; prikazuje sažete razloge neuspjeha
- Igrajte sa bilo koje strane, poništite, ponovo pokrenite, zadržite zapis kretanja, pregledajte igre i spremite do 20 igara lokalno u pregledniku
- Referenca otvaranja šaha iz CC0 Lichess Masters Opening Explorera sa timeoutom od 1 s, keširanjem i tihim vraćanjem
- Točak miša normalno skroluje stranicu preko ploče; samo Ctrl/⌘+točkić zumira (75%–150%). Xiangqi koristi drvenu ploču i ugrađene crvene/crne komade sprite-a

## Brz početak

Instaliraj sa npm-a:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razviti iz izvora:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Provjere: `pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop sa konfigurisanim modelom; Node.js i pnpm za razvoj.

## Uznake

- AI se koristi samo za odabir pravnih poteza i izradu nastavnih objašnjenja; klijent se poklapa sa lokalnom listom legalnih poteza prije igranja.
- Sačuvane igre pohranjuju samo tip igre, poteze, stranu, rezultat i vremensku oznaku — bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0 ili noviji. Mehanizmi pravila: chess.js (BSD-2-klauzula), elephantops (GPL-3.0-ili noviji), @johnmorrisdotca/narabe (MIT); vidi TREĆA-OBAVJEŠTENJE.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

