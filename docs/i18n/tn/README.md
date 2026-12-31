[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Plugin e e bulegileng ya motshamekô wa tafole go ikatisa ka DeepSeek Harness (DSH) e e akaretsang Chess, Xiangqi (Chinese chess) le Gomoku. Bula lebokoso la matlhakore la Board Club go tshameka kgatlhanong le dimotlelara tsa DSH tse di rulagantsweng, phimola, simolola gape mme o kope ditlhatlhobo tsa metshameko.

## Dikarolo

- Enjene ya melawana ya selegae e netefatsa motsamao mongwe le mongwe le maemo a bofelo; AI e tlhopha fela go tswa mo metsamaong ya semolao mme ga e ke e nna motswedi wa boammaaruri
- E bala buka ya motlamedi/sekao e e dirang, e rata maiteko a mannye a go baya mabaka mme e dirisa tekanyetso ya metsotsoana e le 90 mo mogaleng mongwe le mongwe; e bontsha ka bokhutshwane mabaka a go palelwa
- Tshameka jaaka letlhakore lengwe le lengwe, busetsa morago, simolola gape, boloka motsamao wa notation, sekaseka metshameko mme o boloke go fitlha go 20 ya metshameko mo sebatling
- Tshedimosetso ya go bula metshameko ya chess e tswa kwa CC0 Lichess Masters Opening Explorer ka 1 s timeout, caching le silent fallback
- Legotlo la legotlo le phetla tsebe ka tlwaelo mo tafoleng; Ctrl/ ⁇ +legotlo fela le a atolosa (75% ⁇ 150%). Xiangqi o dirisa lepolanka la logong mme o tsenya diphefo tse dikhibidu/tse dintsho

## Simolola ka Bonako

Tsenya go tswa npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Tlhagisa go tswa mo motsweding:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ditsheke: `pnpm typecheck && pnpm test`.

## Ditlhokego

DeepSeek Harness desktop e e nang le mofuta o o rulagantsweng; Node.js le pnpm ya tlhabololo.

## Dintlha

- AI e dirisiwa fela go tlhopha dikgato tsa semolao le go tlhagisa ditlhaloso tse di rutang; modirisi o bapisa kgatlhanong le lenaane la selegae la dikgato tsa molao pele a tshameka.
- Metshameko e e bolokilweng e boloka fela mofuta wa motshameko, metsamao, letlhakore, maduo le setempe sa nako ⁇ ga go na dinotlolo kgotsa ditshwantsho tsa boto.

## Laesense & Dikadimo

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephanttops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); bona THIRD-PARTY-NOTICES.md.

---

Go bona dintlha tse di oketsegileng, ditshwantsho tsa sekirini le ditokomane tsotlhe, bona [KGAOLO YA BOITHUTLHOGANYO YA Se-China e e Tletseng](../../../README.md)

