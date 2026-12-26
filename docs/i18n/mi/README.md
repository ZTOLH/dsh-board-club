[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Karapu Poari a DSH

He puna tuwhera-pūtake te papanga-pai mahi taputapu mo DeepSeek Harness (DSH) e hipoki ana Chess, Xiangqi (Chinese chess) me Gomoku. Whakatuwherahia te pae taha o te Club Board ki te takaro i nga tauira DSH kua whirihora, whakakorea, whakahoutia, me te tono arotake kēmu.

## Ngā āhuatanga

- Ko te miihini ture a rohe e whakamana ana i nga nekehanga katoa me nga ahuatanga mutunga; ko te AI anake e whiriwhiri ana i nga neke ture kaore ano kia waiho hei puna o te pono
- Ka pānui i te kātapu kaiwhakarato/ tauira mahi, ka pai ake te kaha whakaarohia iti me te tono i te rohe 90 s mo ia karanga; e whakaatu ana i nga take o te hapa poto
- Tākaro rite taha, whakakorea, tīmata anō, pupuri i te tohu neke, arotake kēmu me te whakaora ake ki te 20 kēmu ā-roto i roto i te pūtirotiro
- Te tohutoro whakatuwhera Chess mai i te CC0 Lichess Masters Opening Explorer me te 1 s timeout, caching me te putake haruru
- Ka huri te wira ki runga i te papa; ka whakaturia noa e Ctrl/ ⁇ +whare (75% ⁇ 150%). Kei te whakamahi a Xiangqi i te papa rakau me nga piriti whero / pango

## Te Tīmata Tere

Tāuta i te npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Te whakawhanake i te puna:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ngā tātaritanga: `pnpm typecheck && pnpm test`.

## Ngā whakaritenga

DeepSeek Harness papamahi ki te tauira whirihora; Node.js me pnpm mo te whanaketanga.

## Ngā mōhiohio

- Ka whakamahia anake te AI hei whiriwhiri i nga nekehanga ture me te whakaputa whakamarama whakaako; ka uru te kiritaki ki te raarangi o te rohe-whakatau-a-ture i mua i te takaro.
- Ka rokiroki nga kēmu kua tiakina anake te momo taakaro, nga nekehanga, te taha, te hua me te waitohu ⁇ kaore he ki, kahore he whakaahua papa.

## Raihana & Ngā Kaupapa

GPL-3.0-ranei. Engine ture: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -ranei-ranei), @johnmorrisdotca/narabe (MIT); tirohia te THIRD-PARTY-NOTICES.md.

---

Mō ētahi atu taipitopito, pikitia me te tuhinga katoa, tirohia te [TE Pānui Kīngari Whakapaipai](../../../README.md)

