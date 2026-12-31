[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Open-source doplnok na cvičenie stolových hier pre DeepSeek Harness (DSH) pokrývajúci šach, Xiangqi (čínsky šach) a Gomoku. Otvorte postranný panel Board Club, aby ste mohli hrať proti nakonfigurovaným modelom DSH, vrátiť späť, reštartovať a požiadať o recenzie hry.

## Vytváranie

- Modul miestnych pravidiel overuje každý pohyb a stav terminálu; AI si vyberá len z legálnych ťahov a nikdy nie je zdrojom pravdy
- Číta katalóg aktívnych poskytovateľov/modelov, uprednostňuje nízke úsilie a uplatňuje limit 90 s na hovor; ukazuje stručné príčiny zlyhania
- Hrajte za obe strany, vráťte späť, reštartujte, ponechajte zápis pohybu, skontrolujte hry a uložte si až 20 hier lokálne v prehliadači
- Referencia na otvorenie šachu z prieskumníka CC0 Lichess Masters Opening Explorer s časovým limitom 1 s, ukladaním do vyrovnávacej pamäte a tichým návratom
- Koliesko myši posúva stránku normálne cez tabuľu; približuje iba Ctrl/⌘+koleso (75 % – 150 %). Xiangqi používa drevenú dosku a vložené červeno-čierne škriatkovia

## Rýchly začiatok

Inštalácia z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vyvinúť zo zdroja:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroly: `pnpm typecheck && pnpm test`.

## Požiadavky

Desktop DeepSeek Harness s nakonfigurovaným modelom; Node.js a pnpm pre vývoj.

## Poznámky

- Umelá inteligencia sa používa iba na výber legálnych pohybov a vytváranie vysvetlení pre vyučovanie; klient sa pred hraním zhoduje s miestnym zoznamom legálnych ťahov.
- Uložené hry ukladajú iba typ hry, ťahy, stranu, výsledok a časovú pečiatku – žiadne klávesy ani snímky hracej plochy.

## Licencia a kreditné prostriedky

GPL-3.0 alebo novšia. Pravidlá pravidiel: chess.js (BSD-2-Clause), elephantops (GPL-3.0 alebo novšia), @johnmorrisdotca/narabe (MIT); pozri THIRD-PARTY-NOTICES.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

