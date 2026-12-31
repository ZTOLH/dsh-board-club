[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Klub predstavenstva DSH

Plugin pre DeepSeek Harness (DSH) s otvoreným zdrojom, ktorý zahŕňa šachy, Xiangqi (čínske šachy) a Gomoku. Otvorte bočný riadok Board Club, aby ste mohli hrať proti konfigurovaným modelom DSH, zrušiť, restartovať a požiadať o recenzie hry.

## Vytváranie

- Lokálne pravidlá motor potvrdzuje každý pohyb a terminálny stav; AI si vyberá len z právnych pohybov a nikdy nie je zdrojom pravdy
- Číta aktívneho kataloga poskytovateľa/modelu, preferuje nízku náročnosť rozumu a uplatňuje 90 sekúndový limit na hovor; ukazuje zrejmé dôvody poruchy
- Hrať ako oboch strán, zrušiť, restartovať, udržať pohyb notáciu, preskúmať hry a uložiť až 20 hier lokálne v prehliadači
- Referencia na otvorenie šachu z CC0 Lichess Masters Opening Explorer s 1 s časovým výpadkom, ukladaním v predkladoch a tichým spätným odstupom
- Hladina myši zvyčajne prevráti stránku cez dosku; len zoomovanie Ctrl/ ⁇ +hled (75% ⁇ 150%). Xiangqi používa drevenú dosku a vložené červené/čierne kúsky sprites

## Rýchly začiatok

Instaľovanie od npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Vývoj z zdroja:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
`pnpm typecheck && pnpm test`.

## Požiadavky

DeepSeek Harness desktop s konfigurovaným modelom; Node.js a pnpm pre vývoj.

## Poznámky

- AI sa používa len na výber právnych pohybov a výroba výučkových vysvetlení; klient pred hraním spĺňa miestny zoznam legálnych pohybov.
- Zachované hry ukladajú iba typ hry, pohyby, stránku, výsledok a časovú značku ⁇ žiadne klávesy alebo zábery na tabuľke.

## Licencia a kreditné prostriedky

GPL-3.0 alebo novšie. Pravidlá motory: chess.js (BSD-2-Clause), elephantops (GPL-3.0-alebo novšie), @johnmorrisdotca/narabe (MIT); pozri THIRD-PARTY-NOTICES.md.

---

Ďalšie podrobnosti, screenshoty a úplná dokumentácia nájdete v [Úplné zjednodušené čínske čítačky](../../../README.md)

