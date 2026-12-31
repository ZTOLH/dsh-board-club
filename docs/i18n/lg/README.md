[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Enkola ya pulagiini ey'omuzannyo oguyitibwa board-game practice plugin for DeepSeek Harness (DSH) ekwata ku Chess, Xiangqi (Chinese chess) ne Gomoku. Ggulawo ekipande ky'ebbali ekya Board Club okuzannya n'ebifaananyi bya DSH ebyateekebwateekebwa, okusazaamu, okutandikawo era noonya ebiragibwa mu mizannyo.

## Ebintu

- Enkola y'amateeka ag'omu kitundu ekakasa buli kikolwa n'embeera ey'enkomerero; AI esalawo ku bikolwa eby'obutemu kyokka nga si nsibuko ya mazima
- Asoma katatoloogi y'omutunzi/omuze gw'empuliziganya, ayagala nnyo okuteesa obutono era n'ateekawo ekkomo lya ssaawa 90 buli kuyita; alaga ensonga ezireetedde obuzibu mu ngeri ennyangu
- Zannya nga buli ludda, ggyamu, ddamu okuzannya, weekuume mu kutambuza obubonero, zikoleko emizannyo era osalewo emizannyo 20 mu browser
- Ekisooka kya CC0 Lichess Masters Opening Explorer nga kiyimirizaawo eddakiika 1, okuteeka mu buyinike (caching) n'okuddaabiriza okw'ekyama
- Namuziga ya mouse etambuza olupapula mu ngeri eya bulijjo ku lubaawo; Ctrl/⌘+wheel zooms yokka (75%–150%). Xiangqi akozesa olubaawo lw’embaawo ne sprites ez’ebitundu ebimyufu/ebiddugavu ebiteekeddwamu

## Okutandika Amangu

Yassaako okuva mu npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Okukulaakulanya okuva ku nsibuko:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Akakebera: `pnpm typecheck && pnpm test`.

## Ebisaanyizo

DeepSeek Harness desktop ng'eriko empandiika; Node.js ne pnpm okuyiiya.

## Ebimu ku byo

- AI ekozesebwa okulonda ebikolwa eby'obwenkanya n'okufulumya okunnyonnyola okw'enjigiriza; omuguzi akola emizannyo ku lukalala lw'ebikolwa eby'obuwenkanya mu kitundu nga tannalinnya.
- Emizannyo egyaterekeddwa gitereka ekika ky’omuzannyo gwokka, entambula, oludda, ebyavaamu ne timestamp — tewali bisumuluzo oba bifaananyi bya bboodi.

## License & Credits

GPL-3.0-oba oluvanyuma. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -oba oluvvannyuma), @johnmorrisdotca/narabe (MIT); laba THIRD-PARTY-NOTICES.md.

---

Okumanya ebisingawo, ebifaananyi by'ekizikiza n'ebitabo byonna, laba [ENKULU EY'OBUCHINJA Obwanguyiddwa](../../../README.md)

