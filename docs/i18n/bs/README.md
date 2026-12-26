[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub odbora DSH

Open-source board-game practice plugin za DeepSeek Harness (DSH) koji pokriva šah, Xiangqi (kineski šah) i Gomoku. Otvori sidebar Board Club da igraš protiv konfiguriranih DSH modela, otkažeš, ponovo pokrenes i zatražiš recenzije igre.

## Karakteristike

- Lokalni mehanizam pravila potvrđuje svaki potez i terminalni stan; AI samo bira od pravnih poteza i nikada nije izvor istine
- Prikazuje aktivni katalog pružatelja/modela, preferira nizak napor razuma i primjenjuje ograničenje od 90 sekundi po pozivu; prikazuje kratke razloge neuspeha
- Igraj sa obje strane, otkaži, ponovo pokrenite, drži notisanje kretanja, pregledajte igre i spasim do 20 igara lokalno u pregledniku
- Referenca za otvaranje šahova iz CC0 Lichess Masters Opening Explorer sa 1 s timeout, keshing i tihim povratkom
- Miša kola obično prebaci stranicu preko ploče; samo Ctrl/ ⁇ +reda zoom (75% ⁇ 150%). Xiangqi koristi drvenog ploča i ugrađene crvene/crne komade sprita

## Brz početak

Instalacija od npm:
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

DeepSeek Harness desktop sa konfigurisanim modelom; Node.js i pnpm za razvoj.

## Uznake

- AI se koristi samo za odabir pravnih poteza i proizvodnju obrazloženja za učenje; klijent se udovoljava lokalnom spisku pravnih potezova pre igranja.
- Sačuvane igre skladište samo tip igre, poteze, strana, rezultat i časovni značka ⁇ nema ključeva ili snimke ploče.

## Licencje i krediti

GPL-3.0 ili noviji. Pravilnici motora: chess.js (BSD-2-Clause), elephantops (GPL-3.0- ili noviji), @johnmorrisdotca/narabe (MIT); gledajte THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

