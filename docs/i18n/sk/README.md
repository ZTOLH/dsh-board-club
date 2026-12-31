[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub predstavenstva DSH

Otvorte bočný panel Board Club, aby ste mohli hrať proti konfigurovaným modelom DSH, zrušiť, reštartovať a požiadať o recenzie hier.

## Vytváranie

- Lokálne pravidlá motora overuje každý ťah a terminálny stav; AI si vyberá len z legálnych pohybov a nikdy nie je zdrojom pravdy
- Číta aktívneho katalógu poskytovateľa/modelu, uprednostňuje nízke úsilí o odôvodnenie a uplatňuje limit 90 sekúnd na jeden hovor; uvádza stručné dôvody zlyhania
- Hrať ako ľubovoľná strana, zvrátiť, restartovať, udržať pohyb notácie, preskúmať hry a uložiť až 20 hier lokálne v prehliadači
- Odkaz na šachové otvorenia z CC0 Lichess Masters Opening Explorer s 1 s timeout, cache a tichým fallbackom
- Koliesko myši prechádza stránkou normálne cez dosku; iba zoom Ctrl/ ⁇ +koles (75% ⁇ 150%). Xiangqi používa drevenú dosku a vložené červené/čierne kúsky sprites

## Rýchly začiatok

Inštalácia z npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Rozvíjanie zo zdroja:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kontroly: `pnpm typecheck && pnpm test`.

## Požiadavky

DeepSeek Harness desktop s nakonfigurovaným modelom; Node.js a pnpm pre vývoj.

## Poznámky

- Umelá inteligencia sa používa len na výber legálnych ťahov a vytváranie výučbových vysvetlení; klient pred hraním porovnáva miestny zoznam legálnych pohybov.
- Uložené hry ukladajú iba typ hry, pohyby, stranu, výsledok a časovú pečiatku ⁇ žiadne kľúče alebo snímky dosky.

## Licencia a kreditné prostriedky

GPL-3.0 alebo novšie. Pravidlá: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); pozri THIRD-PARTY-NOTICES.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

