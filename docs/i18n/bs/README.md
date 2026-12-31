[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Klub Odbora

Open-source ploča za igranje igre DeepSeek Harness (DSH) koja pokriva šah, Xiangqi (kineski šah) i Gomoku. Otvorite bočnu traku kluba da biste igrali protiv konfigurisanih DSH modela, poništili, ponovo pokrenuli i zatražili preglede igara.

## Karakteristike

- Lokalno pravilo motora potvrđuje svaki potez i terminalno stanje; AI samo bira od legalnih poteza i nikada nije izvor istine
- Čita aktivni katalog provajdera/modela, preferira mali napor u razmatranju i primenjuje ograničenje od 90 sekundi po pozivu; prikazuje sažetak razloga neuspeha
- Igrajte kao bilo koja strana, poništiti, restartirati, zadržati pokret notaciju, pregled igre i sačuvati do 20 igara lokalno u pretraživaču
- Referencija za šahovske otvore iz CC0 Lichess Masters Opening Explorer sa 1 s timeoutom, keširanjem i tihim fallbackom
- Točak miša obicno prelazi stranicu preko ploce; samo Ctrl/ ⁇ +točak zumira (75% ⁇ 150%). Xiangqi koristi drvenu plocu i ugrađene crvene / crne komade sprite

## Brz početak

Instaliranje sa npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvijati iz izvora:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Provjera: `pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop sa konfigurisanim modelom; Node.js i pnpm za razvoj.

## Uznake

- Veštačka inteligencija se koristi samo za odabir legalnih poteza i proizvodnju obrazovanja objašnjenja; klijent se poklapa sa lokalnom listom pravnih poteza prije igranja.
- Sačuvane igre čuvaju samo vrstu igre, poteze, stranu, rezultat i vremenski pečat ⁇ bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

