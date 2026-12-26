[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# Club njiitu DSH

Jëfandikukat bu ubbi-yugub jokkook njàngat ngir DeepSeek Harness (DSH) ci xéet, Xiangqi (Xinéew xéet) ak Gomoku.

## Xët yi ci wàll gi

- Fëppal gi ci réew mi di dëggal lépp lu ñu jëfe ak àdduna gu mujj; AI dafa tànn rekk ci jëfandikoo yoon yi te duñu nekk fu jëm dëgg
- Kàddu kataloogu jëfandikukat bi/modèle bi, gën a gëna néew doole ci jëfekaay bi te jëfe njëkk bu 90 s ci waxtu; wone na ay làquñ yu mujj
- Jëndal ci ñaari wàllu, di dëddu, di fésuwaat, sàmm ay jëfandikoo, seetlu ay xët yi te sàmm 20 xët ci biir web
- Xët yi ci wàll gi ci CC0 Lichess Masters Opening Explorer ak 1 s timeout, caching ak silent fallback
- Xëy-xëy xëy-xaay yi di jàll ci kaw tabla bi; Ctrl/ ⁇ +wheel zooms rekk (75% ⁇ 150%). Xiangqi jëfandikoo tabla gi ak xëy jaaru / sujjóor yu ñu tëj

## Jëfandikukat bu mucc

Jëfandikukat ci npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Wàll ci wàllu:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Xët yi ci wàll gi: `pnpm typecheck && pnpm test`.

## Yëfandikukat yi

DeepSeek Harness desktop ak modél gu ñu koy def; Node.js ak pnpm ngir jëfeel.

## Xët yi ci wàll gi

- AI di jëfandikoo rekk ngir tànn ay jëfi yoon ak sàkku làkk yu jàngu; client bi dafa mat ci listu jëfi yoon yi ci réew mi, ba noppi mu xettal.
- Ci ay xët yi ñu sàmm, ñooy sàkk rekk type du giñ, jëwri, wàllu, mbugal ak timestamp ⁇ amul ci kaw wala ci mbind yuy wàll.

## Lisans ak cox-cox

GPL-3.0 walla lu ëpp. Motori gi di jëfe: chess.js (BSD-2-Clause), elephanttops (GPL-3.0-wala lu ëpp), @johnmorrisdotca/narabe (MIT); seet THIRD-PARTY-NOTICES.md.

---

Ci yeneen xët, foto yi ak wàll gi, xool [Kàddu ci Chinéen wu bare](../../../README.md)

