[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club de la rédaction DSH

Jëfandikoo na ab jokkoo ci DeepSeek Harness (DSH) ngir jëfandikoo xaj, Xiangqi (xaj bu Siin) ak Gomoku.

## Xët yi ci wàll gi

- Jëfandikukat yi di ko jiite ci réew mi dañuy ràññee bépp jëfekaay ak wàll gu mujj gi; AI bi dafay tànn rekk ci jëfekaay yu jub te du nekk benn yoon lu dëggu
- Jàngal kataloog bi ñuy jëfandikoo ak liggéeykat bi, gën a bëgg ab jéem-néeg bu néew te jëfe 90s ci woote bu nekk; wone ay sabab yu am solo yu tax mu ñàkk
- Jëfandikoo ci benn wàll, def, delloowaat, toppal notatiŋ bu jëm ci doxalin, seetlu ay xeej ak denc ba 20 xeej ci sa browser
- Jëfandikukat bu CC0 Lichess Masters Opening Explorer ak 1s timeout, caching ak silent fallback
- Penu jiné dafay scroll xët wi ci kaw tablo bi; Kontrol/⌘+zoom pëno yi kese (75%–150%). Xiangqi dafay jëfandikoo tablo bant ak ay sprite yu xonk/yu ñuul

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
Jëfandikukat:`pnpm typecheck && pnpm test`.

## Yëfandikukat yi

DeepSeek Harness desktop ak benn model bu ñu def; Node.js ak pnpm ngir njariñ.

## Xët yi ci wàll gi

- Ay jëfandikoo nañu ko rekk ngir tànn ay doxalin yu jub te di sàkk ay leeral yu jàngale; kliis bi daal di matte ak li ñu bind ci wàllug doxalin yu yoon yi bala muy doxal.
- Poo yiñ denc duñu denc ludul xeetu poo yi, toxu yi, wet yi, resultaa yi ak timestamp bi — amul caabi wala nataali tablo.

## Lisans ak cox-cox

GPL-3.0-or-later. Jëfandikukat: chess.js (BSD-2-Clause), elephantops (GPL-3.0 or-later), @johnmorrisdotca/narabe (MIT); xool ci THIRD-PARTY-NOTICES.md.

---

Ci yeneen xët, foto yi ak wàll gi, xool [Kàddu ci Chinéen wu bare](../../../README.md)

