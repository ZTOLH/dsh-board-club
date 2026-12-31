[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Bodi Kalap

Wanpela open-source board-game practice plugin bilong DeepSeek Harness (DSH) i karamapim Chess, Xiangqi (Chinese chess) na Gomoku. Opim sidebar bilong Board Club long pilai wantaim ol DSH model, undo, restart and request game reviews.

## Ol samting

- Local rule engine i save validim olgeta wokabaut na terminal stat; AI i makim tasol ol lo i orait long en na em i no as bilong tok tru
- Ritim ol tok i stap long katalog bilong ol bratasista/model, mekim liklik wok bilong skelim na putim 90 seken limit long wan wan singaut; kamapim klia as bilong fail
- Yu ken pilai olsem wanpela hap, rausim, statim gen, holim notesen bilong wokabaut, skelim ol gem na seivim inap 20 gem long ples insait long browser
- Chess opensing referans bilong CC0 Lichess Masters Opening Explorer wantaim 1 s timeout, caching na silent fallback
- Mouse wil i save scroll long pes olsem normal antap long bodi; Ctrl/ ⁇ +wil tasol i zoom (75% ⁇ 150%). Xiangqi i yusim wanpela diwai bodi na em i putim retpela/black pipia sprites

## Kisim Wok hariap

Instal long npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kisim save long as bilong en:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Sekim: `pnpm typecheck && pnpm test`.

## Ol samting ol i mas mekim

DeepSeek Harness despot wantaim wanpela konfigurarim model; Node.js na pnpm bilong divelopmen.

## Ol not

- AI i save mekim wok long en bilong makim ol samting em lo i orait long mekim na kamapim ol tok bilong skulim man long en. Klient i mas skelim lista bilong ol samting i stret long mekim paslain long em i pilai.
- Ol pilai i save stap long ol, ol i save putim tasol kain pilai, pasin bilong pilai, sait, resis na taim ⁇ no gat ki o piksa bilong bodi.

## Tok Pisin na Ol Kredit

GPL-3.0-or-later. Ol rule engine: chess.js (BSD-2-Clause), elephantops (GPL-3.0 or-later), @johnmorrisdotca/narabe (MIT); lukim THIRD-PARTY-NOTICES.md.

---

Bilong kisim sampela save moa, piksa bilong skrin na olgeta toksave, lukim [Finim olgeta tok bilong Tok Saina i Stap Oltaim](../../../README.md)

