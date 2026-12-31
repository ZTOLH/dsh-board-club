[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de conseil DSH[Soppi gongikuwaay bi]

Jëfandikukat bu ubbi xët wi mooy DeepSeek Harness (DSH) buy jëfandikoo xaj, Xiangqi (xaj gu Siin) ak Gomoku.

## Xët yi ci wàll gi

- Jëfandikukat yi ci wàllug doxalinu réew mi dañuy ràññee bépp doxalin ak àdduna bu mujj bi; AI dafay tànn rekk ci doxaliin yu jub te du nekk benn yoon lu aju ci dëgg
- Jàngal catalog bi di jëfandikoo, gën a bëgg ab jéem-néeg bu néew te jëfandikoo 90s ci woote bu nekk; wone ay sabab yu gàtt yu tax mu ñàkk
- Jëfandikukat:Crown-a-Nation (Xët yi lëkkalook wii) xët ci suuf am nañ ab lëkkalekaay buy jëm Royuwaay bi:
- Jëfandikukat bu CC0 Lichess Masters Opening Explorer ak 1s timeout, caching and silent fallback
- Mouse wheel bi dafay dawal xët wi ci board bi; Ctrl/ ⁇ +wheel zooms rekk (75% ⁇ 150%). Xiangqi dafay jëfandikoo wood board ak red/black piece sprites

## Jëfandikukat bu mucc

Jëfandikoo ci npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Jëfandikoo ci fuur gi:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Xëti: `pnpm typecheck && pnpm test`.

## Yëfandikukat yi

DeepSeek Harness desktop ak benn modil bu ñu samp; Node.js ak pnpm ngir njariñ.

## Xët yi ci wàll gi

- AI dafay jëfandikoo rekk ngir tànn ay doxalin yu jub te jural ay leeral ci njàngale; kliin bi dafa ànd ak lijaasa jëfekaayu yoon bu nekk bala muy doxal.
- Jëf yu ñu denc rekk lañuy denc: type, move, side, result ak timestamp ⁇ no keys or board snapshots.

## Lisans ak cox-cox

GPL-3.0-or-later. Jëfandikukat: chess.js (BSD-2-Clause), elephantops (GPL-3.0 or-later), @johnmorrisdotca/narabe (MIT); xoolal THIRD-PARTY-NOTICES.md.

---

Ci yeneen xët, foto yi ak wàll gi, xool [Kàddu ci Chinéen wu bare](../../../README.md)

