[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Komiti Faatino Club

O se punaoa tatala-taaloga laupapa-taaalo faʻataʻitaʻiga plugin mo DeepSeek Harness (DSH) e aofia ai Chess, Xiangqi (Chinese chess) ma Gomoku. Tatala le Komiti Faatino Club itu e taʻalo faasaga i configured DSH faʻata'itaʻiga, soloia, toe amataina ma talosagaina iloiloga taʻaloga.

## Vaega

- O le afi tulafono i le lotoifale e faʻamaonia uma gaioiga ma tulaga faʻaiʻu; o le AI naʻo le filifilia mai gaioiga faʻatulafonoina ma e le o se mafuaʻaga o le mea moni
- Faitau le lisi o kamupani e tuuina atu auaunaga po o faataitaiga, e sili i le taumafaiga mafaufau maualalo ma faaaoga se 90 sekone tapulaa valaau taitasi; faaalia mafuaaga toilalo puupuu
- Taaalo o se itu, soloia, restart, tausia siitia notation, toe iloilo taaloga ma faasaoina i luga i le 20 taaloga i le lotoifale i le browser
- Faʻamatalaga amata o le Chess mai le CC0 Lichess Masters Opening Explorer ma le 1 s timeout, caching ma le faʻalogo filemu
- O le uili o isumu e faʻasolo i luga o le laupapa; naʻo Ctrl / ⁇ + uili zooms (75% ⁇ 150%). Xiangqi faʻaaogaina se laupapa laupapa ma tuʻufaʻatasia mumu / uliuli fasi sprites

## Amata vave

Faʻapipiʻi mai le npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ia atiaʻe mai le puna:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Siaki: `pnpm typecheck && pnpm test`.

## Manaoga

DeepSeek Harness desktop ma se faʻataʻitaʻiga faʻatulagaina; Node.js ma pnpm mo atinae.

## Faʻamatalaga

- E na o le filifilia o gaoioiga faaletulafono ma tuuina atu faamatalaga e aoao ai; e fetaui lelei le kalani i le lisi o gaoioiga faale-tulafono a o lei taaalo.
- O taaloga ua teuina e na o le ituaiga taaloga, gaoioiga, itu, taunuuga ma taimi ⁇ leai ni ki po o ata puupuu o le laupapa.

## Laisene & Faaunetupe

GPL-3.0-po o le mulimuli ane. Tulafono afi: chess.js (BSD-2-Faʻamatalaga), elephantops (GPL-3.0 poʻo le mulimuli ane), @johnmorrisdotca/narabe (MIT); vaʻai THIRD-PARTY-NOTICES.md.

---

Mo nisi faamatalaga, screenshots ma pepa aloaia atoa, vaai i le [Faitau atoa o le gagana Saina ua faafaigofieina](../../../README.md)

