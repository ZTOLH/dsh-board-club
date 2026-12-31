[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Odbornički klub DSH

Dodatak za vježbu društvenih igara otvorenog koda za DeepSeek Harness (DSH) koji pokriva šah, Xiangqi (kineski šah) i Gomoku. Otvorite bočnu traku Board Cluba da igrate protiv konfiguriranih DSH modela, poništite, ponovno pokrenite i zatražite recenzije igre.

## Označenja

- Mehanizam za lokalna pravila potvrđuje svaki potez i stanje terminala; AI bira samo legalne poteze i nikada nije izvor istine
- Čita katalog aktivnih pružatelja usluga/modela, preferira mali napor razmišljanja i primjenjuje ograničenje od 90 s po pozivu; prikazuje sažete razloge neuspjeha
- Igrajte kao bilo koja strana, poništite, ponovno pokrenite, zadržite notaciju poteza, pregledajte igre i spremite do 20 igara lokalno u pregledniku
- Šahovska uvodna referenca iz CC0 Lichess Masters Opening Explorera s vremenskim ograničenjem od 1 s, predmemoriranjem i tihim vraćanjem
- Kotačić miša pomiče stranicu normalno preko ploče; samo Ctrl/⌘+kotačić zumira (75%–150%). Xiangqi koristi drvenu ploču i ugrađene crveno/crne spriteove

## Brz početak

Instalirajte iz npm-a:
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

DeepSeek Harness desktop s konfiguriranim modelom; Node.js i pnpm za razvoj.

## Unimka

- AI se koristi samo za odabir ispravnih poteza i izradu nastavnih objašnjenja; klijent se poklapa s lokalnim popisom legalnih poteza prije igranja.
- Spremljene igre pohranjuju samo vrstu igre, poteze, stranu, rezultat i vremensku oznaku - bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0 ili noviji. Motori pravila: chess.js (BSD-2-Clause), elephantops (GPL-3.0-ili noviji), @johnmorrisdotca/narabe (MIT); pogledajte OBAVIJESTI TREĆIH STRANA.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

