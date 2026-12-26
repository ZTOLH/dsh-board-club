[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Setlhopha sa Boto ya DSH

Go na le thulaganyo ya go dirisa tshekatsheko ya DeepSeek Harness (DSH) e e akaretsang Chess, Xiangqi (Chinese chess) le Gomoku. Bula Board Club sidebar go tshameka kgatlhanong le dikai tsa DSH tse di rulagantsweng, go tlosa, go simolola sesha le go kopa ditlhatlhobo tsa metshameko.

## Dikarolo

- Enjene ya melao ya mo lefelong e tlhomamisa gore go na le sengwe se se dirang gore motho a tsamaye sentle le gore a nne mo boemong jo bo felelang; AI e tlhopha fela mo dikgweding tsa semolao mme ga e ise e ko e nne motswedi wa boammaaruri
- Bala katalogo ya motlamedi/modelo o o dirang, o rata go dira ka natla thata mme o dirisa selekanyo sa metsotso e le 90 ka mogala; bontsha mabaka a a utlwalang sentle a go palelwa
- Tshameka ka bobedi, tlosa, simolola gape, boloka letshwao la go tsamaya, sekaseka metshameko mme o boloke metshameko e le 20 mo sebatli
- Tshedimosetso ya go bula kgwele ya dinao e e tswang mo CC0 Lichess Masters Opening Explorer ka nako ya go tswa, go boloka sekhomaretsi le go boela morago ga nako
- Mouse wheel e kgweetsa tsebe ka tsela ya tlwaelo mo godimo ga board; ke Ctrl/ ⁇ +wheel zooms fela (75% ⁇ 150%). Xiangqi o dirisa board ya logong le dipapetla tse di tshweu tsa mmala o o bohibidu

## Simolola ka Bonako

Go tsenya go tswa npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Go tswa mo motsweding:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ditšheke: `pnpm typecheck && pnpm test`.

## Ditlhokego

DeepSeek Harness desktop e e nang le modelo o o rulagantsweng; Node.js le pnpm go tlhabolola.

## Dintlha

- AI e dirisiwa fela go tlhopha dikgato tsa semolao le go tlhagisa ditlhaloso tsa go ruta; moreki o bapisa lenaane la mo lefelong la gagwe la go dira dikgato tsa molao pele a tshameka.
- Metshameko e e bolokilweng e boloka mofuta wa metshameko, metsamao, letlhakore, diphelelo le setempe sa nako fela ⁇ ga go na dikonopo kgotsa ditshwantsho tsa tafole.

## Laesense & Dikadimo

GPL-3.0 kgotsa morago ga foo. Ditirelo tsa molao: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-kana morago ga foo), @johnmorrisdotca/narabe (MIT); bona THIRD-PARTY-NOTICES.md.

---

Go bona dintlha tse di oketsegileng, ditshwantsho tsa sekirini le ditokomane tsotlhe, bona [KGAOLO YA BOITHUTLHOGANYO YA Se-China e e Tletseng](../../../README.md)

