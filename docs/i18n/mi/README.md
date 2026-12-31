[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Kōhanga Kaiwhakahaere

He mono-pūtake tuwhera-kōpae-kōrero mo DeepSeek Harness (DSH) e hipoki ana i te Chess, Xiangqi (Chess Chinese) me Gomoku. Whakatuwheratia te papa pae o te Poari Poari ki te takaro ki nga tauira DSH kua whirihorahia, whakakorea, whakaara ano ka tono arotake kēmu.

## Ngā āhuatanga

- Ka whakamanahia e te miihini ture a rohe nga nekehanga katoa me te mana mutunga; ko te AI anake ka whiriwhiri i nga nekehangatanga ture kaore ano kia puta mai te pono
- Pānui i te kaiwhakarato / tauira pukapuka, pai te kaha whakaaro iti, me te tono i te 90 hēkona ia karanga rohe; whakaatu poto take kore
- Play rite tetahi taha, undo, tīmata anō, pupuri nekehanga tohu, arotake kēmu me te whakaora ake ki te 20 kēmu rohe i roto i te pūtirotiro
- Whakapāho whakatuwhera mai i te CC0 Lichess Masters Opening Explorer me te 1 s wa roa, te penapena me te whakahoki puku
- Ko te wira kiore e huri ana i te whaarangi i runga i te papa; ko nga Ctrl / ⁇ + wira anake e whakanuia (75% ⁇ 150%). Ka whakamahia e Xiangqi he papa rakau me nga sprites piriti / pango kua whakauruhia

## Te Tīmata Tere

Tāuta mai i te npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Te whakawhanake mai i te pūtake:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
He tirotiro: `pnpm typecheck && pnpm test`.

## Ngā whakaritenga

DeepSeek Harness papamahi ki te tauira whirihora; Node.js me pnpm mo te whanaketanga.

## Ngā mōhiohio

- Ka whakamahia te AI hei whiriwhiri i nga nekehanga ture me te whakaputa whakamarama whakaako; ka rite te kiritaki ki te raarangi nekehanga-ture o te rohe i mua i te purei.
- Ka taea e koe te tiki i nga mea katoa mai i te papaanga o te papa.

## Raihana & Ngā Kaupapa

GPL-3.0-ranei muri. Nga miihini ture: chess.js (BSD-2-Aronga), elephantops (GPL-3.0 ranei-i muri mai), @johnmorrisdotca/narabe (MIT); tirohia te THIRD-PARTY-NOTICES.md.

---

Mō ētahi atu taipitopito, pikitia me te tuhinga katoa, tirohia te [TE Pānui Kīngari Whakapaipai](../../../README.md)

