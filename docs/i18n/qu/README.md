[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club sutiyuq p'anqaman t'inkimuqkuna

DeepSeek Harness (DSH) nisqapaq, chaki, Xiangqi (chinwa chaki) hinaspa Gomoku nisqakunapaq huk pukllaykuna.

## Imaynatan

- Local Rules Engineqa, tukuy movimientota, terminal estadota ima qhawachin; AIqa legal movimientosmanta akllakun, manataq jayk'aq cheqaq kayninchu.
- Qhichwa siminchikpi qillqasqa kaqkuna, mana ancha yachayniyuq runata munaspa, 90 segundosllata llamkayta atipanapaq; mana allin willakuykunata rikuchin
- Pichus pukllayninpi, kutirichiy, kutichiy, puririy notacionta waqaychay, pukllasqakunata qhaway, 20 pukllakunamanpis kay browserpi qelqay
- CC0 Lichess Masters Opening Explorer nisqawan 1 s timeout, caching, silent fallback nisqawan
- Mouse ruedaqa páginapi q'ipinata qhawachin; Ctrl/ ⁇ +rueda zoom (75% ⁇ 150%). Xiangqiqa sach'a tablawan, yuraq / ch'iyar t'ikamanta sprites nisqawan llamk'achikun

## Imaynatataq qallariy

Npmmanta churana:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Qellqa:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Qhaway: `pnpm typecheck && pnpm test`.

## Imaynanchus

DeepSeek Harness Desktop nisqawan, allin wakichisqa modelo; Node.js, pnpm ima llamk'anapaq.

## Qelqasqa

- Alli yachayqa, kamachiymanjina ruwakunapaq akllaspa, yachachiyta ima sut'inchan; chayraykutaq, runap ñawpanpi kamachikuymanjina ruwakuq listawan kikinchakun.
- Salvasqa pukllaykuna, pukllay rikch'aqkuna, churanakuykuna, chakra, tukukuykuna, horario ⁇ mana t'ikrasqakunachu.

## Licenciakuna & Creditos

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Juk kutipi willakuyta, ekranokunata hinaspa tukuy documentakunataqa [Qhichwa simita qhelqaspa ñawiriy](../../../README.md)

