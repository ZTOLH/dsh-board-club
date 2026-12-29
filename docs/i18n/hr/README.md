[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Otvorena biblioteka za praksu igara za DeepSeek Harness (DSH) koja uključuje šah, xiangqi (kineski šah) i gomoku. Otvorite stranu Board Club da igrate protiv konfiguriranih modela DSH, povratite potez, ponovite igru i zahtijevate pregled igre.

## Označenja

- Lokalni pravilnik provjerava svaki potez i konačni stanje; AI samo izabire legalne poteze i nikad nije izvor istine
- čita aktivan katalog dostavljača/modela, preferira manji rad u razmišljanju i primjenjuje ograničenje od 90 sekundi po pozivu; prikazuje kratke razloge neuspjeha
- Igrajte kao bilo koju stranu, povratite potez, ponovite igru, održavajte notaciju poteza, pregledajte igre i sačuvajte do 20 lokalnih igara u pretraživaču
- Početni referent za šah iz CC0 Lichess Masters Opening Explorer s vremenskim ograničenjem od 1 s, sa cache-om i tijekom bez zvuka
- Klik na myši skrola stranicu normalno nad igrom; samo Ctrl/⌘+kolo za povećanje (75%–150%). Xiangqi koristi drevnu tablu i ugrađene crne i crvene figure

## Brz početak

Instalirajte preko npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Razvijajte iz izvornog koda:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Provjera: `pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop s konfiguriranim modelom; Node.js i pnpm za razvoj.

## Unimka

- AI se koristi samo za odabir legalnih poteza i stvaranje objašnjenja za obuku; klijent se uspoređuje s lokalnom listom legalnih poteza pri igri.
- Spremeni igre sprema samo tip igre, poteze, stranu, rezultat i vremenski oznak – bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0-i-dalje. Sistemi pravila: chess.js (BSD-2-Clause), elephantops (GPL-3.0-i-dalje), @johnmorrisdotca/narabe (MIT); pogledajte THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka zaslona i potpune dokumentacije pogledajte [Potpuni pojednostavljeni kineski README](../../../README.md)

