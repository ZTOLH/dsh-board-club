[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Dɔdzikpɔha ƒe Habɔbɔ

Aʋatsonuƒomɔ̃ si le ʋuʋu na DeepSeek Harness (DSH) si ƒo nu tso Chess, Xiangqi (Chinese chess) kple Gomoku ŋu. Ʋu Board Club ƒe axa dzi be nàkpɔ DSH modela siwo woɖo la, trɔ asi le wo ŋu, gbugbɔ wo ɖo anyi eye nàbia be woaɖo game ŋuti nyatakakawo ɖe ye.

## Nɔnɔmeawo

- Xexeame ƒe sewo ŋuti mɔ̃a léa afɔ ɖe sia ɖe si wòɖe kple eƒe nɔnɔmewo me ɖe asi; A.I. tiae le afɔɖeɖe siwo le se nu dome ko eye menye nyateƒe tsoƒe o
- Xlẽa dɔwɔla si le dɔ wɔm la ƒe ŋkɔwo kple eƒe kpɔɖeŋu me nyawo, medina be woabu nuwo ŋu fũu o eye wòzãa sekɛnd 90 ɖe wo ŋu; eɖea nu gbegblẽ wɔwɔ ŋuti susuwo fiana kpuie
- Fefe abe akpa eveawo dometɔ ɖesiaɖe ene, trɔ asi le wo ŋu, gbugbɔ dze egɔme, dzra zɔzɔme ƒe dzesi ɖo, dzro fefewo me eye nàdzra fefe siwo ade 20 ɖo le browser la me
- Chess opening reference tso CC0 Lichess Masters Opening Explorer kple 1 s timeout, caching kple silent fallback
- Aʋala ƒe ʋuʋu le axa dzi le ɖoɖo nu; Ctrl/ ⁇ +aʋala ƒe ʋeʋẽ koe (75% ⁇ 150%). Xiangqi zãa atifɔti eye wòna wotrɔ asi le dzĩ kple yibɔ ŋu

## Dze egɔme kaba

Ðoɖo tso npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Dzidziɖedzi tso dzɔtsoƒe:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Kpɔ: `pnpm typecheck && pnpm test`.

## Ele be woawɔ nu

DeepSeek Harness desktop kple configured model; Node.js kple pnpm na development.

## Ŋɔŋlɔwo

- Wozãa A.I. tsɔ tiaa afɔɖeɖe siwo le se nu ko eye wònana wofiaa alesi woawɔ nuawoe; ewɔa ɖeka kple esiwo le se me la ƒe ŋkɔwo hafi dzea fefe gɔme.
- Fefe siwo woɖena ɖi la nyea fefenuwo, afɔɖeɖewo, akpaawo, nu si dzɔ kple ɣeyiɣi ƒe dzesi ko ⁇ keys alo board snapshots aɖeke meli o.

## Mɔɖeɖe & Gaɖenɔnɔ

GPL-3.0-or-later. Rule engines: chess.js (BSD-2-Clause), elephantops (GPL-3.0 or-later), @johnmorrisdotca/narabe (MIT); see THIRD-PARTY-NOTICES.md.

---

Ne èdi numeɖeɖe bubuwo, screenshots kple agbalẽ bliboa la, kpɔ [Kpeɖodzi si me nyawo le bɔbɔe wu](../../../README.md)

