[简体中文](../../../README.md) · [English](../en/README.md) · [한국어](../ko/README.md) · [日本語](../ja/README.md) · [Русский](../ru/README.md) · [Español](../es/README.md) · [Français](../fr/README.md) · [Deutsch](../de/README.md) · [Português](../pt/README.md) · [Italiano](../it/README.md) · [全部 149 种语言 →](../LANGUAGES.md)

# DSH Board Club

Isang open-source na plugin para sa pagsasanay sa board games sa DeepSeek Harness (DSH): Chess, Xiangqi (Chinese chess) at Gomoku. Buksan ang sidebar ng Board Club para maglaro laban sa mga naka-configure na DSH model, mag-undo, mag-restart at humingi ng pagsusuri ng laro.

## Mga Pangunahing Tampok

- Ang lokal na rules engine ay nagpapatunay ng bawat galaw at terminal state; ang AI ay pumipili lamang ng legal na galaw at hindi kailanman pinagmumulan ng katotohanan
- Binabasa ang aktibong provider/model catalog, mas pinapaboran ang mababang reasoning effort at naglalapat ng 90 s limit bawat call; nagpapakita ng maikling dahilan ng pagkabigo
- Maglaro sa alinmang panig, mag-undo, mag-restart, panatilihin ang move notation, suriin ang mga laro at mag-save ng hanggang 20 laro nang lokal sa browser
- Sanggunian ng chess openings mula sa CC0 Lichess Masters Opening Explorer na may 1 s timeout, cache at tahimik na fallback
- Ang mouse wheel ay normal na nagso-scroll ng pahina sa ibabaw ng board; tanging Ctrl/⌘+wheel ang nag-Zoom (75%–150%). Gumagamit ang Xiangqi ng kahoy na board at naka-embed na pulang/itim na piyesa

## Mabilis na Pagsisimula

I-install mula sa npm:
```sh
dsh plugin --profile desktop add dsh-board-club
```
Mag-develop mula sa source:
```sh
git clone https://github.com/ZTOLH/dsh-board-club.git && cd dsh-board-club
pnpm install --config.node-linker=hoisted && pnpm build
dsh plugin --profile desktop add "link:<absolute path to clone>"
```
Mga check: `pnpm typecheck && pnpm test`.

## Mga Kinakailangan sa System

DeepSeek Harness Desktop na may naka-configure na model; Node.js at pnpm para sa development.

## Mga Tala

- Ang AI ay ginagamit lamang para pumili ng legal na galaw at magbigay ng paliwanag pang-edukasyon; sinusuri ng client ang galaw laban sa lokal na listahan ng legal na galaw.
- Ang mga naka-save na laro ay naglalaman lamang ng uri ng laro, galaw, panig, resulta at timestamp — walang keys o board snapshots.

## Lisensya at Kredito

GPL-3.0-or-later. Mga rules engine: chess.js (BSD-2-Clause), elephantops (GPL-3.0-or-later), @johnmorrisdotca/narabe (MIT); tingnan ang THIRD-PARTY-NOTICES.md.

---

Para sa buong detalye, screenshot at teknikal na tala, tingnan ang [Buong dokumentasyong Tsino](../../../README.md)

