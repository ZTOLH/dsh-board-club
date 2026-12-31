[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Odborni klub

Open-source pločica za vježbanje stolnih igara za DeepSeek Harness (DSH) koja pokriva šah, Xiangqi (kineski šah) i Gomoku. Otvorite bočnu traku kluba da biste igrali protiv konfiguriranih DSH modela, poništili, ponovno pokrenuli i zatražili preglede igara.

## Označenja

- Lokalno pravilo motora potvrđuje svaki potez i terminalno stanje; AI samo bira od zakonitih poteza i nikada nije izvor istine
- Čita aktivni katalog pružatelja usluga/modela, preferira niski razlozi i primjenjuje ograničenje od 90 sekundi po pozivu; prikazuje kratke razloge za neuspjeh
- Igrajte kao bilo koja strana, poništiti, ponovno pokrenuti, zadržati pomak notacije, pregled igre i sačuvati do 20 igara lokalno u pretraživaču
- Referencija za šahovske otvore iz CC0 Lichess Masters Opening Explorer s 1s timeoutom, keširanjem i tihim fallbackom
- Kružni kotač miša obicno prelazi stranicu preko ploče; samo Ctrl / ⁇ + kružni zum (75% ⁇ 150%). Xiangqi koristi drvenu ploču i ugrađene crvene / crne komade sprite

## Brz početak

Instaliranje od npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvoj iz izvora:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Provjera: `pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop s konfiguriranim modelom; Node.js i pnpm za razvoj.

## Unimka

- Umjetna inteligencija se koristi samo za odabir legalnih poteza i izradu objašnjenja za poučavanje; klijent se podudara s lokalnom listom legalnih pokreta prije igranja.
- Sačuvane igre pohranjuju samo vrstu igre, poteze, stranu, rezultat i vremenski pečat ⁇ bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); vidi THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

