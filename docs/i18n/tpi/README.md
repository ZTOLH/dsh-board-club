[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Bodi Klup

Wanpela open source-bord-game prais plugin bilong DeepSeek Harness (DSH) karamapim Chess, Xiangqi (Chinese chess) na Gomoku. Opim sidebar bilong Board Club long pilai wantaim ol DSH model, undo, restart na askim long lukim gen ol gem.

## Ol samting

- Lokal lo enjin i save skelim olgeta samting ol man i mekim na stat bilong ol long ples we ol i laik go long en; AI i save makim tasol ol samting em i orait long en, na em i no as bilong tok tru
- Ritim ol buk na nius bilong ol bratasista i wok long mekim wok, em i no gat bikpela tingting na em i putim 90 seken tasol long olgeta wan wan toktok; soim klia as bilong ol hevi
- Yu ken pilai long wanpela hap, rausim, statim gen, notim ol senis, skelim ol gem na seivim 20 gem long browser
- Chess opensing referans long CC0 Lichess Masters Opening Explorer wantaim 1 s timeout, caching na silent fallback
- Mouse wil i scroll long pes normal long bodi; Ctrl/ ⁇ +wil tasol i zoom (75% ⁇ 150%). Xiangqi i yusim diwai board na ol retpela/black piece sprites

## Kisim Wok hariap

Instal long npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kisim save long as bilong ol tok:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ol i skelim: `pnpm typecheck && pnpm test`.

## Ol samting ol i mas mekim

DeepSeek Harness desktops wantaim wanpela konfigurarim model; Node.js na pnpm bilong divelopmen.

## Ol not

- AI i save mekim wok long en bilong makim ol samting em lo i tok ol i ken mekim na kamapim ol tok bilong skulim man long en; klient i mas skelim ol samting em gavman i tok ol inap mekim paslain long em i pilai.
- Ol gem i save stap long ol, em ol kain gem tasol, ol singsing, sait, resis na taimstamp ⁇ no gat ki o piksa bilong bodi.

## Tok Pisin na Ol Kredit

GPL-3.0-or-later. Ol rule engine: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); lukim THIRD-PARTY-NOTICES.md.

---

Bilong kisim sampela save moa, piksa bilong skrin na olgeta toksave, lukim [Finim olgeta tok bilong Tok Saina i Stap Oltaim](../../../README.md)

