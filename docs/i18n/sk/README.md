[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Otvorený plugin na trénovanie hráča pre DeepSeek Harness (DSH), ktorý zahŕňa šach, Xiangqi (chinšké šachy) a Gomoku. Otvorte panel Board Club, aby ste hrali proti nastaveným DSH modelom, vrátili pohyb, spustili novú hru a požiadali o hodnotenie hry.

## Vytváranie

- Lokálny pravidlový motor overuje každý pohyb a konečný stav; umelá inteligencia vyberie len z povolených pohybov a nikdy nie je zdrojom pravdy
- Číta aktívny katalog poskytovateľa/modelu, preferuje nízku úroveň rozvoja a aplikuje limit 90 sekúnd na volanie; zobrazuje krátky dôvod zlyhania
- Hrajte ako jednu stranu, vráťte pohyb, spustite novú hru, uchovajte notáciu pohybu, hodnotite hry a uchovajte až 20 hráčskych hier lokálne v prehľadu
- Referencia na otváranie šachu z CC0 Lichess Masters Opening Explorer s časovým limitom 1 s, cache a tichý fallback
- Kliknutím myši prehliadka prechádza stránku normálne nad hracím plánom; len Ctrl/⌘+kliknutie myši zväčšuje (75%–150%). Xiangqi používa drevený plán a vložené obrázky červených a čiernych kameňov

## Rýchly začiatok

Inštalácia z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vývoj z zdrojov:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroly: `pnpm typecheck && pnpm test`.

## Požiadavky

Desktop prehladávateľho prostredia s nastaveným modelom; Node.js a pnpm pre vývoj.

## Poznámky

- AI sa používa len na výber právnych pohybov a vytvorenie výkladov pre vyučovanie; klient porovnáva s lokálnym zoznamom právnych pohybov pred hraním.
- Uložené hry uchovávajú len typ hry, pohyby, stranu, výsledok a čas – žiadne kľúče alebo snímky pozícii.

## Licencia a kreditné prostriedky

GPL-3.0 alebo novšie. Engine pre pravidlá: chess.js (BSD-2-Clause), elephantops (GPL-3.0 alebo novšie), @johnmorrisdotca/narabe (MIT); pozrite sa na súbor THIRD-PARTY-NOTICES.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

