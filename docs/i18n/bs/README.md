[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Otvorena biblioteka za praksu igara šahovskih igara za DeepSeek Harness (DSH) koja uključuje šah, Xiangqi (kineski šah) i Gomoku. Otvorite stranu Board Club da igrate protiv konfiguriranih modela DSH, povratite potez, ponovite igru i zahtijevate pregled igre.

## Karakteristike

- Lokalni sistem pravila provjerava svaki potez i konačni stanje; AI samo izabire legalne poteze i nikad nije izvor istine
- čita katalog aktivnog poslužitelja/modela, preferira manji rad za razmišljanje i primjenjuje ograničenje od 90 sekundi po pozivu; prikazuje kratke razloge neuspeha
- Igrajte kao bilo koja strana, povratite potez, ponovite igru, održavajte notaciju poteza, pregledajte igre i sačuvajte do 20 lokalnih igara u pretraživaču
- Reference za početne poteze iz CC0 Lichess Masters Opening Explorer s ograničenjem od 1 sekunde, cache i tihom zamjenom
- Kolo miša scrolluje stranicu normalno nad igrom; samo Ctrl/⌘+kolo miša omogućava povećanje (75%–150%). Xiangqi koristi drevnu tablu i ugrađene crvene i crne figure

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
Provera: `pnpm typecheck && pnpm test`.

## Zahtjevi

DeepSeek Harness desktop sa konfiguriranim modelom; Node.js i pnpm za razvoj.

## Uznake

- AI se koristi samo za odabir legalnih poteza i generisanje objašnjenja za obuku; klijent se uspoređuje s lokalnom listom legalnih poteza pre nego što igra.
- Sačuvane igre čuvaraju samo tip igre, poteze, stranu, rezultat i vremenski oznak – bez ključeva ili snimaka ploče.

## Licencje i krediti

GPL-3.0-or-later. Sistemi pravila: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); vidi THIRD-PARTY-NOTICES.md.

---

Za više detalja, snimaka ekrana i kompletnu dokumentaciju pogledajte [Cjelokupna pojednostavljena kineska README](../../../README.md)

