[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Ẹ̀ka Ìgbìmọ̀ Ọ̀gá DSH

O kan ṣiṣi orisun boodi- ere adaṣe afikun fun DeepSeek Harness (DSH) ti o bo Chess, Xiangqi (Chinese chess) ati Gomoku. Ṣii awọn Board Club ẹgbẹ ibà lati mu lodi si ti iṣeto DSH awoṣe, undo, tun bẹrẹ ki o si beere awọn game atunyẹwo.

## Àwọn Àmì

- Àwọn ìlànà tó wà ní àdúgbò máa ń mú kí gbogbo ìgbésẹ̀ àti ipò tí wọ́n bá ti dé ṣẹ̀ṣẹ̀ ṣẹ̀ṣẹ́ ṣẹ̀ṣẹ̣ ṣẹ̀ṣẹ ṣẹ̀ṣẹ̌ ṣẹ̀ṣẹ̃ ṣẹ̀ṣẹjú; àwọn ìsọfúnni nípa ohun alààyè nìkan ni AI máa ń yan láti inú àwọn ìgbésẹ̀ òfin, kò sì sí àní-àní pé ó jẹ́ orísun òtítọ́
- Ka akojọ aṣayan olupese / awoṣe ti nṣiṣe lọwọ, fẹ igbiyanju ti o kere julọ ati fi idiwọn 90 s fun ipe kan; fihan awọn idi ti ikuna ti o nipọn
- Ṣe bi ẹgbẹ mejeeji, yọ kuro, tun bẹrẹ, tọju iṣipopada, ṣe atunyẹwo awọn ere ati fipamọ to awọn ere 20 ni agbegbe ninu ẹrọ lilọ kiri
- Àlàyé ìṣípayá àgbájá láti inú CC0 Lichess Masters Opening Explorer pẹ̀lú ìgbà dídíje, àfihàn àti àtúnṣe tí kò ní ìsọfúnni
- Àgbákò òrùlé tí àtẹ̀gùn ń ṣe máa ń yí ojú ìwé náà ká lórí wàláà; ìyípadà tó bá ti ń wáyé nínú àgbákò nìkan ni Ctrl/ ⁇ +wheel (75% ⁇ 150%).

## Ẹsẹ̀kẹsẹ̀ Yí Iṣẹ́ Dání

Fi sori ẹrọ lati npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gbé àtúnṣe sí:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Àwọn àyẹ̀wò: `pnpm typecheck && pnpm test`.

## Àwọn Ohun Tí A Nílò

DeepSeek Harness desktop pẹlu awoṣe ti a ṣatunṣe; Node.js ati pnpm fun idagbasoke.

## Àwọn àlàyé

- AI ni a lo nikan lati yan awọn igbesẹ ofin ati ṣe alaye ẹkọ; alabara baamu pẹlu atokọ iṣeto ofin ti agbegbe ṣaaju ki o to mu ere.
- Awọn ere ti a fipamọ tọju nikan iru ere, awọn gbigbe, ẹgbẹ, abajade ati akoko-iṣiro ⁇ ko si bọtini tabi awọn fọto igbimọ.

## Ètò àti Àǹfààní

GPL-3.0 tabi nigbamii. Awọn ẹrọ ofin: chess.js (BSD-2-Clause), elephantops (GPL-3.0-tabi nigbamii), @johnmorrisdotca/narabe (MIT); wo THIRD-PARTY-NOTICES.md.

---

Fún ìsọfúnni síwájú sí i, àwọn àwòrán àpapọ̀ àti ìwé tó kún fún ẹ̀rí, wo [ÀWỌN Ẹ̀SÍ TÓ WÒ DÁKÙTÚ Lórí èdè Ṣáínà](../../../README.md)

