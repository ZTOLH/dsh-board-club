[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Wanpela plugin bilong mekim wok long bordspela spel long Open Source for DeepSeek Harness (DSH) em i karamapim Chess, Xiangqi (Chinese chess) na Gomoku.

## Ol samting

- Ol lo bilong ol hap i save strongim olgeta samting yumi mekim na olgeta samting yumi save mekim; AI i save makim tasol ol samting yumi laik bihainim long rot bilong lo, na em i no as bilong tok tru
- Em i save ritim ol tok bilong ol wokman/model, em i save mekim wok long liklik taim na em i no gat bikpela hatwok long mekim olsem.
- Ritim ol hap, rausim, stat gen, holim tok bilong wokabaut, skelim ol pilai na putim inap 20 pilai long ples insait long browser
- Toksave bilong opensim ol sjak long CC0 Lichess Masters Opening Explorer wantaim 1 seken timeout, caching na silent fallback
- Mius i save raunim pes bilong pepa long ples bilong putim ol samting long en.

## Kisim Wok hariap

Install long npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Wok bilong kisim save long ol samting:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ol sek: `pnpm typecheck && pnpm test`.

## Ol samting ol i mas mekim

DeepSeek Harness desktop wantaim wanpela modela ol i bin putim; Node.js na pnpm bilong kamapim.

## Ol not

- Ol i yusim AI bilong makim ol samting long lo tasol na kamapim ol tok bilong skulim ol man; klien i save skelim ol samting long dispela lista paslain long em i mekim pilai.
- Ol save bilong ol game i stap long sait bilong ol game tasol, na ol moves, side, result na timestamp tasol.

## Tok Pisin na Ol Kredit

GPL-3.0 o bihain. Ol namba wan masin: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or bihain), @johnmorrisdotca/narabe (MIT); lukim THIRD-PARTY-NOTICES.md.

---

Bilong kisim sampela save moa, piksa bilong skrin na olgeta toksave, lukim [Finim olgeta tok bilong Tok Saina i Stap Oltaim](../../../README.md)

