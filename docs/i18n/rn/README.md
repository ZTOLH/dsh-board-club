[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Umugwi w'abagize Inama Nyobozi ya DSH

Ni uburyo bwo gukina umukino w'urupapuro (plagi) ku buntu, ukoreshwa mu gukina inkino nka Chess, Xiangqi na Gomoku.

## Ibimenyetso

- Imigambi yo mu karere iremeza ko buri ntambwe n'intambwe ya nyuma ari nziza; IA ihitamwo gusa intambwe zemewe kandi ntiyigera iba isoko ry'ukuri
- Asoma urutonde rw'abatanga serivisi/urw'aberekana imiterere, akihitamwo gukoresha uburyo bworoshe bwo kwiyumvira kandi agakoresha umwanya ntarengwa w'amasegonda 90 ku butumire; yerekana mu buryo burashe impamvu z'uguhomba gukora nabi
- Gukina ku ruhande rumwe, gusubiramwo, gutangura, kugumana notation y'ingendo, gusuzuma imikino no kuzigama inkino 20 mu kibanza cawe muri browser
- Icerekana ko umuntu ashobora kwugurura urukino rw'urukino rwa chess muri CC0 Lichess Masters Opening Explorer hamwe n'umwanya w'inyuma w'isegonda 1, caching na fallback itavuga
- Uruzogi rw'imbeba ruzunguruka urupapuro bisanzwe hejuru y'urupapuro; gusa Ctrl / ⁇ + uruziga rurakwegera (75% ⁇ 150%). Xiangqi akoresha urupapuro rw'ibiti hamwe n'ibice bitukura / vyirabura bishushanijwe

## Gutangura ningoga

Kwinjiza kuva npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Gukura ku nkomoko:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Amasheke: `pnpm typecheck && pnpm test`.

## Ibisabwa

DeepSeek Harness desktop hamwe na configured model; Node.js na pnpm yo kwubaka.

## Amanota

- AI ikoreshwa gusa mu guhitamwo ingendo zemewe no gutanga ibisobanuro vy'inyigisho; umukiriya arerekana urutonde rw'ingendo zemewe imbere yo gukina.
- Imikino yazigamwe ibika gusa ubwoko bw'umukino, ingendo, uruhande, ingaruka n'umwanya ⁇ nta mpfunguruzo canke amafoto y'urwego.

## Urutonde rw'ibitabu vy'umutsindo

GPL-3.0-canke-inyuma. Ingingo z'amategeko: chess.js (BSD-2-Clause), elephantops (GPL-3.0 canke-inyuma), @johnmorrisdotca/narabe (MIT); raba THIRD-PARTY-NOTICES.md.

---

Ushaka kumenya n'ibindi, amafoto y'icaduka be n'ibitabu vy'ido n'ido, raba [INKURU Y'IGICHINESE YORONDIWE mu buryo bworoshe](../../../README.md)

