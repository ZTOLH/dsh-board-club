[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Ekibinja ky'Abasirikale

Plugin ey'okuzannya emizannyo gya palamenti eri mu kabonero akali ku ddwaaliro DeepSeek Harness (DSH) ekwata ku chess, Xiangqi (Chinese chess) ne Gomoku.

## Ebintu

- Enkola y'amateeka ag'omu kitundu ekakasa buli kintu kye tukola n'engeri gye tukikolamu; AI esalawo ku bintu ebikolebwa mu mateeka kyokka nga si ye nsibuko y'amazima
- Asoma kataloogiki w'omuweereza/omutunzi omukozi, asalawo okukola ekituufu nga talina mugaso era ataddewo ekkomo lya ssande 90 buli kuyita; alaga ensonga ezimu eziviirako obutali bwenkanya
- Play nga buli ludda, reverse, restart, okukuuma okutambula notation, bakuba emizannyo era okuwonya okutuuka ku mipiira 20 mu browser
- Ensonga y'okufungula kwa chess okuva ku CC0 Lichess Masters Opening Explorer nga waliwo ekiseera eky'okusitukiramu, okuteeka mu kasanduuko n'okukomawo mu bugenderevu
- Enkola y'empeke ey'omu kibugo ekikubye ku lupapula; Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%). Xiangqi akozesa olupapula olw'omuti n'ebikonde eby'ekizikiza ebiriko langi emmyufu

## Okutandika Amangu

Okuteeka okuva npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Okutandika okuva ku nsibuko:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Checks: `pnpm typecheck && pnpm test`.

## Ebisaanyizo

DeepSeek Harness desktop nga erina emizingo egikwatiddwa; Node.js ne pnpm okuzimba.

## Ebimu ku byo

- AI ekozesebwa okulonda obuyimba bw'amateeka n'okuteekawo ennyinnyonnyola ez'okuyigiriza; omutunzi aguganya ku lukalala lw'obuyimba bwâ€TMamateeka nga tannaba kuzannya.
- Emizannyo egiri mu ndabika essaawo omuwendo gw'omuzannyo, okuddaabiriza, ekitundu, ebyavaamu n'ekitabo ky'ekiseera kyokka ⁇ tewali bisumuluzo oba ebifaananyi ku ntebe.

## License & Credits

GPL-3.0 oba oluvannyuma. Enkola z'amateeka: chess.js (BSD-2-Clause), elephantops (GPL-3.0-oba oluvannyuma), @johnmorrisdotca/narabe (MIT); laba THIRD-PARTY-NOTICES.md.

---

Okumanya ebisingawo, ebifaananyi by'ekizikiza n'ebitabo byonna, laba [ENKULU EY'OBUCHINJA Obwanguyiddwa](../../../README.md)

