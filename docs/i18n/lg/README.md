[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Enkola ya pulagiini ey'omuzannyo gw'ebikonde ku DeepSeek Harness (DSH) ekwata ku Chess, Xiangqi (Chess y'omu China) ne Gomoku. Ggulawo ekipande ku ludda lw'ekifo kya Board Club okuzannya n'ebifaananyi bya DSH ebyateekebwateekebwa, okusazaamu, okuddamu okutandika n'okusaba okwekenneenya emizannyo.

## Ebintu

- Enkola y'amateeka ag'omu kitundu ekakasa buli ntambula n'embeera ey'enkomerero; AI esalawo okuva mu ntambuza eziri mu mateeka era si nsibuko ya mazima
- Asoma katabo ka provider/model akolerawo, ayagalira ddala enkola y'okulowooza entonotono era n'ateeka ekkomo ku ssekonda 90 buli kuyita; alaga ensonga z'okulemererwa mu bufunze
- Play as either side, undo, restart, keep move notation, review games and save up to 20 games locally in the browser (Zannya ng'oludda olumu, buusaayo, ddamu okuzannya, nyweza obubonero bw'entambula, weekenneenye emizannyo era osale emizannyo nga 20 mu kifo kyo mu browser)
- Okuggula kw'ebikonde okuva mu CC0 Lichess Masters Opening Explorer nga n'ekiseera kya ssaawa emu, okuteeka mu kasirise era n'okuddaabiriza okw'ekyama
- Omupiira gw'empologoma gukyusa olupapula mu ngeri eya bulijjo ku kipande; Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%) yokka. Xiangqi akozesa ekipande ky'omuti n'ebitundu ebikubiddwa eby'obumyufu n'ekizungu

## Okutandika Amangu

Okussa mu npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Okukulaakulanya okuva ku nsibuko:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Okukebera: `pnpm typecheck && pnpm test`.

## Ebisaanyizo

DeepSeek Harness desktop ng'eriko ekitundu ekyateekebwateekebwa; Node.js ne pnpm okuyiiya.

## Ebimu ku byo

- AI ekozesebwa okulonda ebikolwa by'amateeka n'okufulumya okunnyonnyola okw'enjigiriza; kasitoma akola emizannyo ku lukalala lw'ebikolwa eby'amateeka mu kitundu nga tannaba kuzannya.
- Emizannyo gy'okutereka gitereka omuzannyo gwokka, ekidduka, oluuyi, ekivaamu n'ekisanja ky'ekiseera ⁇ tewali bubonero oba ebifaananyi by'omupiira.

## License & Credits

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); laba THIRD-PARTY-NOTICES.md.

---

Okumanya ebisingawo, ebifaananyi by'ekizikiza n'ebitabo byonna, laba [ENKULU EY'OBUCHINJA Obwanguyiddwa](../../../README.md)

