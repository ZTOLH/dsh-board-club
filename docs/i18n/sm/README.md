[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Komiti Faatino Club

O se tatala-puna laupapa-taaloga faʻataʻitaʻiga plugin mo DeepSeek Harness (DSH) e aofia ai Chess, Xiangqi (Chinese chess) ma Gomoku. Tatala le Board Club sidebar e taʻalo faʻasaga i configured DSH models, undo, restart and request game reviews.

## Vaega

- afi tulafono i le lotoifale faamaonia gaoioiga uma ma tulaga tigaina; na filifili ai le AI mai siitia faaletulafono ma e le o le puna o le upu moni
- Faitau le toaaga tuuina / faataitaiga lisi, e fiafia i le taumafaiga mafaufau maualalo ma faaaoga se 90 sekone tapulaa valaau taitasi; faaalia puupuu mafuaaga toilalo
- Taaalo o so o se itu, undo, restart, tausia siitia notation, toe iloilo taaloga ma faasaoina e oo atu i le 20 taaloga i le lotoifale i le browser
- Faʻamatalaga amata o le Chess mai le CC0 Lichess Masters Opening Explorer ma le 1 s timeout, caching and silent fallback
- O le uili o le isumu e faʻasolosolo i luga o le laupapa; naʻo Ctrl / ⁇ + uili zooms (75% ⁇ 150%). Xiangqi faʻaaogaina se laupapa laupapa ma faʻapipiʻi mumu / uliuli fasi sprites

## Amata vave

Faʻapipiʻi mai le npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Atiaʻe mai le puna:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Siaki: `pnpm typecheck && pnpm test`.

## Manaoga

DeepSeek Harness desktop ma se faʻataʻitaʻiga faʻatulagaina; Node.js ma pnpm mo le atinaʻeina.

## Faʻamatalaga

- O le AI e faʻaaogaina naʻo le filifilia o gaioiga faʻatulafono ma faia ni aʻoaʻoga faʻamatalaina; e fetaui le tagata ma le lisi o tulafono i le lotoifale ae leʻi taʻalo.
- Taaloga faaolaina teu na o taaloga ituaiga, siitia, itu, taunuuga ma timestamp ⁇ leai ki po o laupapa snapshots.

## Laisene & Faaunetupe

GPL-3.0-po o le mulimuli ane. Tulafono afi: chess.js (BSD-2-Fuaiupu), elephantops (GPL-3.0 po o le mulimuli mai), @johnmorrisdotca/narabe (MIT); tagai i le THIRD-PARTY-NOTICES.md.

---

Mo nisi faamatalaga, screenshots ma pepa aloaia atoa, vaai i le [Faitau atoa o le gagana Saina ua faafaigofieina](../../../README.md)

