[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Kalapu a le Komiti Faatino o le DSH

O se punavai tatala-punaupapa taʻaloga toleniga plugin mo DeepSeek Harness (DSH) aofia ai Chess, Xiangqi (Chinese chess) ma Gomoku. Tatala le Komiti Faatino Club itupa e taaalo i configured DSH faataitaiga, faalēaogāina, restart ma talosaga iloiloga taaloga.

## Vaega

- O le afi tulafono i le lotoifale e faamaonia ai gaioiga uma ma tulaga o le faʻaiuga; naʻo le AI e filifilia mai gaioiga faaletulafono ma e leʻi avea lava ma punavai o le upu moni
- Faitau le lisi o le kamupani e tuuina atu / faataitaiga galue, fiafia i le taumafaiga maualalo o le mafuaaga ma faaaoga se tapulaa 90 s i le valaauga; faaalia manino mafuaaga o le toilalo
- Taaalo i le itu e lua, faalēaogāina, restart, tausia le faailoga o le agai, iloilo taaloga ma faasaoina e oo atu i le 20 taaloga i le lotoifale i le browser
- Faasino i le tatalaina o le Chess mai le CC0 Lichess Masters Opening Explorer ma 1 s timeout, caching ma le faʻavaivaia filemu
- O le uili o le isumu e faʻasolo le itulau i luga o le laupapa; naʻo Ctrl / ⁇ +uili zooms (75% ⁇ 150%). Xiangqi faʻaaogaina se laupapa laupapa ma tuʻufaʻatasia mumu / uliuli fasi sprites

## Amata vave

Faʻapipiʻi mai npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Atinae mai le punavai:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Suʻega: `pnpm typecheck && pnpm test`.

## Manaoga

DeepSeek Harness desktop ma se faataitaiga faatulagaina; Node.js ma pnpm mo atinae.

## Faʻamatalaga

- E na o le AI e faʻaaogaina e filifili ai gaioiga faaletulafono ma gaosia ai aʻoaʻoga faʻamatalaga; e fetaui le tagata faʻatau i le lisi o tulafono-galue faʻaletulafono i le lotoifale ae leʻi taalo.
- Taaloga teuina teu na o ituaiga taaloga, gaoioiga, itu, taunuuga ma taimi faamaufaailoga ⁇ leai ni ki po o le laupapa snapshots.

## Laisene & Faaunetupe

GPL-3.0 po o le mulimuli ane. afi tulafono: chess.js (BSD-2-Clause), elephantops (GPL-3.0-po o le mulimuli), @johnmorrisdotca/narabe (MIT); tagai THIRD-PARTY-NOTICES.md.

---

Mo nisi faamatalaga, screenshots ma pepa aloaia atoa, vaai i le [Faitau atoa o le gagana Saina ua faafaigofieina](../../../README.md)

