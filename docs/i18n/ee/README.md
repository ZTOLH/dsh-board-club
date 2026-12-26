[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Dɔdzikpɔha Ƒe Klubu

Xexeame ƒe game-play-srɔ̃gbalẽvi si nye Open Source plugin aɖe na DeepSeek Harness (DSH) si me woŋlɔa Xexea, Xiangqi (Xinatɔwo ƒe xexea) kple Gomoku le. Ʋu Board Club ƒe axaɖaka la ne nàɖu DSH ƒe modela siwo woɖo ɖi, nàɖe asi le wo ŋu, nàgbugbɔ adze egɔme eye nàbia be woabu woƒe gamewo ŋu kpɔ.

## Nɔnɔmeawo

- Dukɔwo ƒe sewo ƒe mɔ̃a wɔa ɖoɖo ɖe nuwɔna ɖesiaɖe kple nɔnɔme si me woto ŋu; nuŋububuwɔwɔ ƒe numekukuwo koe wowɔna le se siwo dzi woda asi ɖo dome eye menye nyateƒe o
- Xlẽa dɔwɔƒegbadzikpɔla/mɔdenu ƒe nuŋɔŋlɔgbalẽvi, tia susu nyui si mebɔ o eye wòzãa 90s ƒe seƒoƒo ɖeka ƒe seɖoƒe; ɖe vodada siwo ta wòdo kpoe la fia
- Wɔe abe akpa eveawo dometɔ ɖeka ene, gbugbɔe ɖa, wɔe wòadze egɔme, lé ŋku ɖe gamewo ŋu, kpɔ game siwo nèwɔ la ŋu eye nàdzra game 20 ɖo le afi si nèle le browser me
- Xexemeɖokuiʋuʋuŋutinya tso CC0 Lichess Masters Opening Explorer si me ɣeyiɣi aɖe, nuxexlẽ kple tɔtɔ ɖiɖi le
- Tsitretsiʋɔ si le nuƒoa dzi la nɔa axawo ŋu tom; Ctrl/ ⁇ +tsitretsi ʋua koe wɔa dɔ ɖe edzi (75% ⁇ 150%).

## Dze egɔme kaba

Tsɔe ɖo npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Wotsɔ nya siwo gbɔna ɖo ŋgɔ:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Gaɖegbalẽvi: `pnpm typecheck && pnpm test`.

## Ele be woawɔ nu

DeepSeek Harness dɔtakpɔ si me nuwɔwɔ ƒe nɔnɔme le; Node.js kple pnpm hena ŋgɔyiyi.

## Ŋɔŋlɔwo

- Wotsɔa AI wɔa dɔ ɖe se siwo wowɔna la ŋu koe heɖea nufialawo ƒe numeɖeɖewo fiana; ele be ame si le dɔa wɔm la nawɔ ɖeka kple se siwo wowɔa le nutoa me hafi wòate ŋu awɔ dɔ.
- Fefe siwo woɖe la ƒe nɔnɔme, nuwɔnawo, akpa si wowɔna, nu si dzɔ kple ɣeyiɣi si woɖo dzi koe woɖuna ⁇ fefe alo aɖabaƒoƒo aɖeke mele eme o.

## Mɔɖeɖe & Gaɖenɔnɔ

GPL-3.0 alo esi va yi. Se ƒe mɔ̃wo: chess.js (BSD-2-Clause), elephantops (GPL-3.0-alo esi va yi), @johnmorrisdotca/narabe (MIT); kpɔ THIRD-PARTY-NOTICES.md.

---

Ne èdi numeɖeɖe bubuwo, screenshots kple agbalẽ bliboa la, kpɔ [Kpeɖodzi si me nyawo le bɔbɔe wu](../../../README.md)

