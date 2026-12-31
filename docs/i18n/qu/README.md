[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club nisqamanta

DeepSeek Harness (DSH) nisqapaq huk pukllaykuna, chaypin tarikun ch'aska, Xiangqi (chinwa ch'aska), Gomoku.

## Imaynatan

- Local rules engine (Llocal kamachiykuna motor) tukuy ima moves, terminal estado nisqawan allinchasqa; AIqa legal moves nisqamanta akllakun, mana jayk'aq chiqaq kayninchu
- Kay wakichiyqa, kay wakichiqpa/ modeloq kathulikuyninpi ñawirin, mana ancha yuyayniyuq kayta munan, 90 segundosta waqyayman churakun; pisichayninchikraykutaq chinkarin
- Pichus ch'iqipi, manachus, kutirichiy, puririy, puriy notacionta waqaychay, pukllaykunata qhaway, 20 pukllaykunaman kay browserpi qelqachiy
- CC0 Lichess Masters Opening Explorer nisqawan 1 s tiempo-suyukunayuq, waqaychay, mana ima willakuytapas ruwanapaq
- Mouse wheelqa, chay páginapi qillqasqa kaqkunata, Ctrl/ ⁇ +wheel zooms (75% ⁇ 150%) nisqawan qhawachin. Xiangqiqa, huk sach'a tablawan ruwanapaq, puka/qara pirqapi qelqasqa sprites nisqakunata utilizan

## Imaynatataq qallariy

Npmmanta churana:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kaypi tʼukurina:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Chayqa `pnpm typecheck && pnpm test` nisqa.

## Imaynanchus

DeepSeek Harness desktop nisqa, huk modelowan; Node.js, pnpm ima llamk'anapaq.

## Qelqasqa

- AIqa, kamachiymanjina puriykunata akllakunapaq, yachachiyta ima sut'inchan; chayraykutaq, runap ñawpaqninpi kamachiyman jina puriykuna listata qhawan.
- Kaypi qelqasqa pukllaykuna, pukllay rikch'aqkuna, churanakuna, chantapis, tukukuynin, horario ima. Mana t'ikrasqachu, mana tarpuywanpas.

## Licenciakuna & Creditos

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Juk kutipi willakuyta, ekranokunata hinaspa tukuy documentakunataqa [Qhichwa simita qhelqaspa ñawiriy](../../../README.md)

