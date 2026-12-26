[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club — Klabu ya Michezo ya Bao

Programu-jalizi ya chanzo wazi ya kufanya mazoezi ya michezo ya bao kwa DeepSeek Harness (DSH): Chess, Xiangqi (chess ya Kichina) na Gomoku. Fungua upande wa Board Club kucheza dhidi ya modeli ya DSH iliyosanidiwa, kufuta hatua, kuanza upya na kuomba ukaguzi wa mchezo.

## Vipengele Vikuu

- Injini ya sheria za ndani huthibitisha kila hatua na hali ya mwisho; AI huchagua tu kati ya hatua halali na si chanzo cha ukweli
- Husoma orodha ya mtoaji/modeli inayotumika, hupendelea reasoning effort ya chini na kuweka kikomo cha 90 s kwa kila wito; huonyesha sababu fupi ya kushindwa
- Cheza upande wowote, futa hatua, anza upya, weka rekodi ya hatua, kagua michezo na hifadhi hadi michezo 20 kwenye kivinjari chako
- Rejea ya ufunguzi wa Chess kutoka CC0 Lichess Masters Opening Explorer ikiwa na muda wa 1 s, akiba na mwendelezo wa kimya
- Gurudumu la panya juu ya bao husogeza ukurasa kawaida; Ctrl/⌘+gurudumu pekee hukuza (75%–150%). Xiangqi ina bao la mbao na vipande vyekundu/nyeusi vilivyojumuishwa

## Kuanza Haraka

Sakinisha kutoka npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Endeleza kutoka chanzo:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Ukaguzi: `pnpm typecheck && pnpm test`.

## Mahitaji ya Mfumo

DeepSeek Harness ya kompyuta yenye modeli iliyosanidiwa; Node.js na pnpm kwa maendeleo.

## Maelezo

- AI hutumiwa tu kuchagua hatua halali na kutoa maelezo ya kufundisha; programu hulinganisha na orodha ya hatua halali za ndani kabla ya kucheza.
- Michezo iliyohifadhiwa ina aina ya mchezo, hatua, upande, matokeo na muda tu — hakuna funguo wala picha za bao.

## Leseni na Shukrani

GPL-3.0-or-later. Injini za sheria: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); angalia THIRD-PARTY-NOTICES.md.

---

Kwa maelezo yote, picha za skrini na maelezo ya kiufundi, angalia [Nyaraka kamili kwa Kichina](../../../README.md)

