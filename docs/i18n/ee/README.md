[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Dɔdzikpɔha ƒe Ha

Enye nuƒomɔ̃ si me mɔɖeɖe le be woaƒo fefe siwo nye Chess, Xiangqi (Chinese chess) kple Gomoku. Ʋu Board Club ƒe axa dzi ne nàkpɔ DSH modelawo eye nàɖe wo ɖa, nàdze wo gɔme ake ahabia be woaɖe videowo na ye.

## Nɔnɔmeawo

- Xexeame ƒe sewo ŋuti mɔ̃a léa afɔ ɖe sia ɖe kple eƒe nɔnɔmewo me ɖe asi; A.I. tiae le se nu eye menye nyateƒe tsoƒe o
- Xlẽa nu tso dɔwɔla si le dɔ wɔm la ƒe ŋkɔwo ŋu, medina be woabu nuwo ŋu boo o eye wòzãa sekɛnd 90 ɖe wo ŋu; eɖea nu gbegblẽ wɔwɔ ŋuti susuwo fia kpuie
- Fefe abe akpa eveawo dometɔ ɖesiaɖe ene, trɔ asi le wo ŋu, gbugbɔ dze egɔme, dzra ɖoɖowɔɖi si dzi wowɔna ɖo la ɖo, dzro fefewo me eye nàdzra fefe siwo ade 20 ɖo le browser la me
- Chess opening reference tso CC0 Lichess Masters Opening Explorer kple 1 s timeout, caching kple silent fallback
- Mouse wheel ʋua axaa le dzɔdzɔme nu le board la dzi; Ctrl/⌘+keke ƒe lolome ɖeɖeko (75%–150%). Xiangqi zãa ati ƒe ʋuƒo kple sprite siwo wotsɔ de eme siwo ƒe amadede nye dzĩ/yibɔ

## Dze egɔme kaba

Ðoɖo tso npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Tso afisi wòtso va:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kpɔdzidzenu: `pnpm typecheck && pnpm test`.

## Ele be woawɔ nu

DeepSeek Harness desktop kple configured model; Node.js kple pnpm na development.

## Ŋɔŋlɔwo

- Wozãa AI tsɔ tiaa se ƒe afɔɖeɖewo ko eye wònana woɖea nu me; ewɔa ɖeka kple dukɔ si me wole la ƒe se siwo dzi woazã afɔɖeɖeawo ɖo hafi adze fefe gɔme.
- Fefe siwo wodzra ɖo la dzraa fefe ƒomevi, ʋuʋu, axa, emetsonu kple ɣeyiɣi ƒe dzesi ko ɖo — safui alo board snapshots aɖeke meli o.

## Mɔɖeɖe & Gaɖenɔnɔ

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 -or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Ne èdi numeɖeɖe bubuwo, screenshots kple agbalẽ bliboa la, kpɔ [Kpeɖodzi si me nyawo le bɔbɔe wu](../../../README.md)

