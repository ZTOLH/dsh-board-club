[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Kay llankayka shuk llankaypak, DeepSeek Harness (DSH) llankaymanta chaki, Xiangqi (Chinese chess), Gomoku nishkami.

## Imaynatan

- Local rules engineqa sapa kutipi ima ruwasqanta, tukuy imaymanatapas atipan; AIqa mana hukllapichu imakunatachus ruwanankuta ajllaspa, manapuni cheqa kajta rikuchinchu
- Llik'i katalogota leespa, pisi yuyayniyoq kayta munan, 90 s. nisqa chantapis llamkaypi ruwakun; allin yuyayninwan mana allinta ruwaqkunata rikuchin
- Imaynanpi kaqtinqa, mana allinpaqmi ruwanchik, kutichinapaqmi, qhawariychis ima ruraykunata, pukllaykutapas qhawarisunchik hinaspa 20 pukllaykunata saqeychis
- CC0 Lichess Masters Opening Explorer nisqamanta ch'akiypi ñawiriyta rikuspan 1 s tiempo tukukuq, saqisqa kachaykunapaq hinaspa mana rimayta atinku
- Ruraq ruedaqa, p'anqaypi rullk'aqmi, chaymanlla qhawayta atin; Ctrl/ ⁇ +ruedacho astawan rikch'akun (75% ⁇ 150%). Xiangqiqa, sach'a tablawan, ch'iyar/ch'iy yuraq t'ikraspa spritawan ima ruwan.

## Imaynatataq qallariy

Npm nisqata instalay:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Kaymanta yachanapaq:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Qhapaqkuna: `pnpm typecheck && pnpm test`.

## Imaynanchus

DeepSeek Harness desktop nisqapi, modelota configurashaspa; Node.js nisqapaq musuqchasqapuraq

## Qelqasqa

- AIqa, mana hukllachasqa kamachiypi ima ruwasqanta ajllaspa yachachikuykunata willanapaqmi; klienteqa pukllaymanta ñawpaqta hukllachasqa kamachikuypi imapas ruwasqanmanta qillqasqanman rikch'akun.
- Qhapaq kaqkunaqa, tapukuqninku, chaymanta ruwasqanku, qhatunakuy, resultata ima.

## Licenciakuna & Creditos

GPL-3.0 icha aswan qhipa. Kamachiq makinakunaqa: chess.js (BSD-2-Clause), elephanttops (GPL-3.0 o más qhipa), @johnmorrisdotca/narabe (MIT); qhaway THIRD-PARTY-NOTICES.md

---

Juk kutipi willakuyta, ekranokunata hinaspa tukuy documentakunataqa [Qhichwa simita qhelqaspa ñawiriy](../../../README.md)

