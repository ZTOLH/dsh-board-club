[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Ẹgbẹ́ Ìgbìmọ̀ DSH

Ohun itanna ti o ni orisun ṣiṣi-orisun fun awọn ere igbimọ fun DeepSeek Harness (DSH) ti o bo Chess, Xiangqi (Chess Chinese) ati Gomoku. Ṣii ẹgbẹ ẹgbẹ Board Club lati mu ṣiṣẹ lodi si awọn awoṣe DSH ti a tunto, fagilee, tun bẹrẹ ati beere awọn atunyẹwo ere.

## Àwọn Àmì

- Ẹ̀rọ ìlànà àdúgbò ń fọwọ́ sí gbogbo ìgbésẹ̀ àti ipò òpin; AI nìkan ni ó yan láti inú àwọn ìgbésẹ́ tó bá òfin mu, kò sì jẹ́ orísun òtítọ́
- Ka awọn ti nṣiṣe lọwọ olupese / awoṣe katalogi, fẹ awọn kekere ero akitiyan ati ki o lo kan 90 s fun ipe opin; fihan concise ikuna idi
- Play bi eyikeyi ẹgbẹ, undo, tun bẹrẹ, pa gbigbe notation, atunyẹwo awọn ere ati ki o fipamọ to 20 awọn ere ni agbegbe ninu awọn aṣàwákiri
- Àkọsílẹ̀ ìfilọ́lẹ̀ Chess láti CC0 Lichess Masters Opening Explorer pẹ̀lú 1 s timeout, caching àti silent fallback
- Ẹrọ eku yiyi oju-iwe naa ni deede lori igbimọ; nikan Ctrl / ⁇ + kẹkẹ awọn isunmọ (75% ⁇ 150%). Xiangqi nlo igbimọ igi kan ati awọn sprites ti a fi sinu pupa / dudu

## Ẹsẹ̀kẹsẹ̀ Yí Iṣẹ́ Dání

Fi sori ẹrọ lati npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Ṣẹda lati orisun:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Awọn ayẹwo: `pnpm typecheck && pnpm test`.

## Àwọn Ohun Tí A Nílò

DeepSeek Harness deskitọpu pẹlu awoṣe ti a tunto; Node.js ati pnpm fun idagbasoke.

## Àwọn àlàyé

- A lo AI nikan lati yan awọn gbigbe ofin ati gbejade awọn alaye ẹkọ; alabara baamu lodi si atokọ gbigbe-ofin agbegbe ṣaaju ki o to mu.
- Awọn ere ti a fipamọ ṣafipamọ iru ere nikan, awọn gbigbe, ẹgbẹ, abajade ati timestamp ⁇ ko si awọn bọtini tabi awọn aworan igbimọ.

## Ètò àti Àǹfààní

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); wo ìwífún nípa àwọn ẹgbẹ kẹta.

---

Fún ìsọfúnni síwájú sí i, àwọn àwòrán àpapọ̀ àti ìwé tó kún fún ẹ̀rí, wo [ÀWỌN Ẹ̀SÍ TÓ WÒ DÁKÙTÚ Lórí èdè Ṣáínà](../../../README.md)

